
import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  useWindowDimensions,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import LetterCard from "./LetterCard";
import LetterDetail from "./LetterDetails";

import { getAlphabet } from "../Services/alphabetservices";

import type {
  AlphabetData,
  AlphabetLetter,
} from "../types/alphabettypes";

// =====================================================
// PROPS
// =====================================================

interface AlphabetScreenProps {
  languageCode: string;
}

type LetterFilter = "all" | "vowel" | "consonant" | "other" | "kana";

// =====================================================
// COLORS
// =====================================================

const C = {
  bg: "#080B20",
  panel: "#111831",
  card: "#151E3D",
  purple: "#9272FF",
  cyan: "#55DDF5",
  pink: "#F18CCB",
  green: "#5ED6AD",
  white: "#FFFFFF",
  text: "#AEB8D6",
  muted: "#7885AA",
  border: "#293456",
};

// =====================================================
// FILTER LABELS
// =====================================================

const FILTER_LABELS: Record<LetterFilter, string> = {
  all: "All",
  vowel: "Vowels",
  consonant: "Consonants",
  other: "Other",
  kana: "Kana",
};

// =====================================================
// COMPONENT
// =====================================================

export default function AlphabetScreen({
  languageCode,
}: AlphabetScreenProps) {
  const { width } = useWindowDimensions();

  const [alphabet, setAlphabet] =
    useState<AlphabetData | null>(null);

  const [selectedLetter, setSelectedLetter] =
    useState<AlphabetLetter | null>(null);

  const [activeFilter, setActiveFilter] =
    useState<LetterFilter>("all");

  const [activeScript, setActiveScript] =
    useState<string>("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const columns =
    width >= 1000 ? 8 : width >= 600 ? 6 : 4;

  // ===================================================
  // FETCH ALPHABET FROM BACKEND
  // ===================================================

  useEffect(() => {
    let active = true;

    const fetchAlphabet = async () => {
      try {
        setLoading(true);
        setError(null);
        setAlphabet(null);
        setSelectedLetter(null);
        setActiveFilter("all");
        setActiveScript("all");

        if (!languageCode?.trim()) {
          throw new Error(
            "Please select a learning language."
          );
        }

        const data = await getAlphabet(languageCode);

        if (!Array.isArray(data.letters)) {
          throw new Error(
            "Invalid alphabet data received from server."
          );
        }

        if (active) {
          setAlphabet(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchAlphabet();

    return () => {
      active = false;
    };
  }, [languageCode]);

  // ===================================================
  // DETECT AVAILABLE FILTERS
  // ===================================================

  const availableFilters = useMemo(() => {
    if (!alphabet) return ["all"] as LetterFilter[];

    const types = new Set(
      alphabet.letters
        .map((letter) => letter.type)
        .filter(Boolean)
    );

    const filters: LetterFilter[] = ["all"];

    const order: LetterFilter[] = [
      "vowel",
      "consonant",
      "kana",
      "other",
    ];

    order.forEach((type) => {
      if (types.has(type)) {
        filters.push(type);
      }
    });

    return filters;
  }, [alphabet]);

  // ===================================================
  // DETECT AVAILABLE SCRIPTS
  // ===================================================

  const availableScripts = useMemo(() => {
    if (!alphabet) return [];

    return Array.from(
      new Set(
        alphabet.letters
          .map((letter) => letter.script)
          .filter((script): script is string => Boolean(script))
      )
    );
  }, [alphabet]);

  // ===================================================
  // FILTER LETTERS
  // ===================================================

  const filteredLetters = useMemo(() => {
    if (!alphabet) return [];

    return alphabet.letters.filter((letter) => {
      const matchesType =
        activeFilter === "all" ||
        letter.type === activeFilter;

      const matchesScript =
        activeScript === "all" ||
        letter.script === activeScript;

      return matchesType && matchesScript;
    });
  }, [alphabet, activeFilter, activeScript]);

  // ===================================================
  // LOADING STATE
  // ===================================================

  if (loading) {
    return (
      <View style={styles.center}>
        <StatusBar barStyle="light-content" />

        <ActivityIndicator
          size="large"
          color={C.cyan}
        />

        <Text style={styles.loadingText}>
          Preparing your learning universe...
        </Text>
      </View>
    );
  }

  // ===================================================
  // ERROR STATE
  // ===================================================

  if (error || !alphabet) {
    return (
      <View style={styles.center}>
        <StatusBar barStyle="light-content" />

        <Ionicons
          name="planet-outline"
          size={48}
          color={C.purple}
        />

        <Text style={styles.errorTitle}>
          Alphabet unavailable
        </Text>

        <Text style={styles.errorText}>
          {error || "No alphabet data found."}
        </Text>
      </View>
    );
  }

  // ===================================================
  // MAIN SCREEN
  // ===================================================

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="light-content" />

      {/* HEADER */}

      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.eyebrow}>
            YOUR LEARNING UNIVERSE
          </Text>

          <Text style={styles.title}>
            Letters & Sounds
          </Text>

          <Text style={styles.subtitle}>
            Discover the building blocks of{" "}
            {alphabet.language_name}.
          </Text>
        </View>

        <View style={styles.headerIcon}>
          <Ionicons
            name="planet"
            size={30}
            color={C.cyan}
          />
        </View>
      </View>

      {/* LANGUAGE INFORMATION */}

      <View style={styles.languageCard}>
        <View style={styles.languageIcon}>
          <Ionicons
            name="language"
            size={23}
            color={C.cyan}
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.languageLabel}>
            CURRENT LANGUAGE
          </Text>

          <Text style={styles.languageName}>
            {alphabet.language_name}
          </Text>
        </View>

        <View style={styles.countBadge}>
          <Text style={styles.countText}>
            {alphabet.letters.length} items
          </Text>
        </View>
      </View>

      {/* SECTION HEADER */}

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Explore the alphabet
        </Text>

        <Text style={styles.sectionSubtitle}>
          Select a category and discover its sounds.
        </Text>
      </View>

      {/* CATEGORY FILTERS */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterContainer}
      >
        {availableFilters.map((filter) => {
          const isActive = activeFilter === filter;

          return (
            <TouchableOpacity
              key={filter}
              activeOpacity={0.8}
              onPress={() => {
                setActiveFilter(filter);
                setSelectedLetter(null);
              }}
              style={[
                styles.filterButton,
                isActive && styles.activeFilterButton,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  isActive && styles.activeFilterText,
                ]}
              >
                {FILTER_LABELS[filter]}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* SCRIPT FILTERS */}

      {availableScripts.length > 1 && (
        <View style={styles.scriptSection}>
          <Text style={styles.scriptHeading}>
            WRITING SYSTEM
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scriptContainer}
          >
            {["all", ...availableScripts].map((script) => {
              const isActive = activeScript === script;

              const label =
                script === "all"
                  ? "All scripts"
                  : script.charAt(0).toUpperCase() +
                    script.slice(1);

              return (
                <TouchableOpacity
                  key={script}
                  activeOpacity={0.8}
                  onPress={() => {
                    setActiveScript(script);
                    setSelectedLetter(null);
                  }}
                  style={[
                    styles.scriptButton,
                    isActive && styles.activeScriptButton,
                  ]}
                >
                  <Text
                    style={[
                      styles.scriptText,
                      isActive && styles.activeScriptText,
                    ]}
                  >
                    {label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      {/* RESULT COUNT */}

      <View style={styles.resultHeader}>
        <Text style={styles.resultTitle}>
          {activeFilter === "all"
            ? "All letters"
            : FILTER_LABELS[activeFilter]}
        </Text>

        <Text style={styles.resultCount}>
          {filteredLetters.length} items
        </Text>
      </View>

      {/* LETTER GRID */}

      {filteredLetters.length > 0 ? (
        <View style={styles.grid}>
          {filteredLetters.map((letter, index) => (
            <LetterCard
              key={`${letter.symbol}-${index}`}
              letter={letter}
              selected={
                selectedLetter?.symbol === letter.symbol
              }
              onPress={() => setSelectedLetter(letter)}
              width={`${100 / columns - 2}%`}
            />
          ))}
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Ionicons
            name="search-outline"
            size={30}
            color={C.muted}
          />

          <Text style={styles.emptyTitle}>
            No items found
          </Text>

          <Text style={styles.emptyText}>
            There are no letters in this category.
          </Text>
        </View>
      )}

      {/* SELECTED LETTER DETAILS */}

      {selectedLetter && (
        <LetterDetail
          letter={selectedLetter}
          onClose={() => setSelectedLetter(null)}
        />
      )}

      {/* FOOTER */}

      <View style={styles.footer}>
        <Ionicons
          name="sparkles-outline"
          size={17}
          color={C.purple}
        />

        <Text style={styles.footerText}>
          Every letter is a new discovery.
        </Text>
      </View>
    </ScrollView>
  );
}

// =====================================================
// STYLES
// =====================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
  },

  content: {
    padding: 24,
    paddingBottom: 50,
  },

  center: {
    flex: 1,
    minHeight: 350,
    backgroundColor: C.bg,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  loadingText: {
    color: C.text,
    marginTop: 16,
    fontSize: 14,
  },

  errorTitle: {
    color: C.white,
    fontSize: 21,
    fontWeight: "700",
    marginTop: 18,
  },

  errorText: {
    color: C.text,
    fontSize: 14,
    marginTop: 8,
    textAlign: "center",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },

  headerText: {
    flex: 1,
    paddingRight: 12,
  },

  eyebrow: {
    color: C.cyan,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 9,
  },

  title: {
    color: C.white,
    fontSize: 29,
    fontWeight: "800",
  },

  subtitle: {
    color: C.text,
    fontSize: 13,
    marginTop: 8,
  },

  headerIcon: {
    width: 58,
    height: 58,
    borderRadius: 19,
    backgroundColor: "#1C2450",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: C.border,
  },

  languageCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: C.panel,
    borderRadius: 17,
    padding: 17,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 32,
  },

  languageIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: "#1C2A4B",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  languageLabel: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.5,
  },

  languageName: {
    color: C.white,
    fontSize: 17,
    fontWeight: "700",
    marginTop: 5,
  },

  countBadge: {
    backgroundColor: "#25204D",
    borderRadius: 9,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },

  countText: {
    color: C.purple,
    fontSize: 11,
    fontWeight: "700",
  },

  sectionHeader: {
    marginBottom: 18,
  },

  sectionTitle: {
    color: C.white,
    fontSize: 19,
    fontWeight: "700",
  },

  sectionSubtitle: {
    color: C.muted,
    fontSize: 12,
    marginTop: 6,
  },

  filterContainer: {
    flexDirection: "row",
    gap: 10,
    paddingBottom: 18,
  },

  filterButton: {
    paddingHorizontal: 19,
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
  },

  activeFilterButton: {
    backgroundColor: "#30265F",
    borderColor: C.purple,
  },

  filterText: {
    color: C.text,
    fontSize: 12,
    fontWeight: "600",
  },

  activeFilterText: {
    color: C.white,
    fontWeight: "800",
  },

  scriptSection: {
    marginBottom: 20,
  },

  scriptHeading: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: 10,
  },

  scriptContainer: {
    flexDirection: "row",
    gap: 8,
  },

  scriptButton: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
  },

  activeScriptButton: {
    borderColor: C.cyan,
    backgroundColor: "#172D48",
  },

  scriptText: {
    color: C.text,
    fontSize: 11,
    fontWeight: "600",
  },

  activeScriptText: {
    color: C.cyan,
  },

  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  resultTitle: {
    color: C.white,
    fontSize: 15,
    fontWeight: "700",
  },

  resultCount: {
    color: C.muted,
    fontSize: 11,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  emptyState: {
    backgroundColor: C.panel,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    padding: 30,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyTitle: {
    color: C.white,
    fontSize: 15,
    fontWeight: "700",
    marginTop: 12,
  },

  emptyText: {
    color: C.muted,
    fontSize: 12,
    marginTop: 6,
    textAlign: "center",
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 35,
  },

  footerText: {
    color: C.muted,
    fontSize: 11,
  },
});
