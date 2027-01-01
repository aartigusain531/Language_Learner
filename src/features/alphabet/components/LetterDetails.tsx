
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import type { AlphabetLetter } from "../types/alphabettypes";

// PROPS
interface LetterDetailProps {
  letter: AlphabetLetter;
  onClose: () => void;
  onPronounce?: () => void;
}

// COLORS
const C = {
  panel: "#111831",
  card: "#151E3D",
  purple: "#9272FF",
  cyan: "#55DDF5",
  white: "#FFFFFF",
  text: "#AEB8D6",
  muted: "#7885AA",
  border: "#293456",
};

// COMPONENT
export default function LetterDetail({
  letter,
  onClose,
  onPronounce,
}: LetterDetailProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>
            YOUR SELECTED LETTER
          </Text>

          <Text style={styles.title}>
            Letter Details
          </Text>
        </View>

        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close letter details"
          style={styles.closeButton}
        >
          <Ionicons name="close" size={21} color={C.text} />
        </Pressable>
      </View>

      <View style={styles.mainContent}>
        <View style={styles.letterBox}>
          <Text
            style={styles.letter}
            adjustsFontSizeToFit
            numberOfLines={1}
          >
            {letter.symbol}
          </Text>
        </View>

        <View style={styles.information}>
          <Text style={styles.letterName}>
            {letter.name}
          </Text>

          <Text style={styles.label}>
            PRONUNCIATION
          </Text>

          <View style={styles.pronunciationRow}>
            <Text style={styles.pronunciation}>
              {letter.pronunciation}
            </Text>

            {onPronounce && (
              <Pressable
                onPress={onPronounce}
                accessibilityRole="button"
                accessibilityLabel="Play pronunciation"
                style={styles.soundButton}
              >
                <Ionicons
                  name="volume-high"
                  size={21}
                  color={C.cyan}
                />
              </Pressable>
            )}
          </View>
        </View>
      </View>

      {letter.example ? (
        <View style={styles.exampleContainer}>
          <View style={styles.exampleHeader}>
            <Ionicons
              name="book-outline"
              size={17}
              color={C.purple}
            />

            <Text style={styles.exampleLabel}>
              EXAMPLE
            </Text>
          </View>

          <Text style={styles.example}>
            {letter.example}
          </Text>

          {letter.example_translation ? (
            <Text style={styles.translation}>
              {letter.example_translation}
            </Text>
          ) : null}
        </View>
      ) : null}

      <View style={styles.footer}>
        <Ionicons
          name="sparkles-outline"
          size={16}
          color={C.purple}
        />

        <Text style={styles.footerText}>
          Practice this sound and explore the next letter.
        </Text>
      </View>
    </View>
  );
}

// STYLES
const styles = StyleSheet.create({
  container: {
    backgroundColor: C.panel,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: C.border,
    padding: 19,
    marginTop: 25,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },

  eyebrow: {
    color: C.cyan,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.5,
  },

  title: {
    color: C.white,
    fontSize: 19,
    fontWeight: "700",
    marginTop: 6,
  },

  closeButton: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: C.card,
    alignItems: "center",
    justifyContent: "center",
  },

  mainContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },

  letterBox: {
    width: 105,
    height: 105,
    borderRadius: 18,
    backgroundColor: "#25204D",
    borderWidth: 1,
    borderColor: C.purple,
    alignItems: "center",
    justifyContent: "center",
  },

  letter: {
    color: C.cyan,
    fontSize: 52,
    fontWeight: "800",
    textAlign: "center",
  },

  information: {
    flex: 1,
  },

  letterName: {
    color: C.white,
    fontSize: 19,
    fontWeight: "700",
    marginBottom: 14,
  },

  label: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.3,
  },

  pronunciationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 7,
  },

  pronunciation: {
    color: C.cyan,
    fontSize: 15,
    flexShrink: 1,
  },

  soundButton: {
    width: 37,
    height: 37,
    borderRadius: 11,
    backgroundColor: C.card,
    alignItems: "center",
    justifyContent: "center",
  },

  exampleContainer: {
    backgroundColor: C.card,
    borderRadius: 13,
    padding: 15,
    marginTop: 22,
  },

  exampleHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  exampleLabel: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.3,
  },

  example: {
    color: C.white,
    fontSize: 21,
    fontWeight: "700",
    marginTop: 12,
  },

  translation: {
    color: C.text,
    fontSize: 12,
    marginTop: 6,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 20,
  },

  footerText: {
    color: C.muted,
    fontSize: 11,
    flex: 1,
  },
});
