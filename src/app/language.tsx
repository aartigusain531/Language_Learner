
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  useWindowDimensions,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const COLORS = {
  background: "#080B2B",
  card: "#111536",
  cardLight: "#171B43",
  purple: "#713CEB",
  violet: "#A65CFF",
  cyan: "#55DDF5",
  white: "#FFFFFF",
  secondary: "#AEB3D4",
  muted: "#858BB5",
  border: "#30365E",
};

const LANGUAGES = [
  { name: "English", flag: "🇬🇧", subtitle: "Learn the global language" },
  { name: "Spanish", flag: "🇪🇸", subtitle: "Explore Spanish culture" },
  { name: "French", flag: "🇫🇷", subtitle: "Discover the French language" },
  { name: "Japanese", flag: "🇯🇵", subtitle: "Start your Japanese journey" },
  { name: "German", flag: "🇩🇪", subtitle: "Learn with confidence" },
  { name: "Korean", flag: "🇰🇷", subtitle: "Explore Korean language" },
  { name: "Italian", flag: "🇮🇹", subtitle: "Learn the language of Italy" },
  { name: "Hindi", flag: "🇮🇳", subtitle: "Explore Hindi language" },
  { name: "Thai", flag: "🇹🇭", subtitle: "Discover something new" },
  { name: "Dutch", flag: "🇳🇱", subtitle: "Begin learning Dutch" },
];

export default function LanguageScreen() {
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const { width } = useWindowDimensions();

  const isDesktop = width >= 900;
  const isSmall = width < 480;

  const handleContinue = () => {
    router.push({
      pathname: "/level",
      params: { language: selectedLanguage },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <View pointerEvents="none" style={styles.decorCircleTop} />
      <View pointerEvents="none" style={styles.decorCircleBottom} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>

          {/* TOP HEADER */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
              activeOpacity={0.75}
            >
              <Ionicons name="arrow-back" size={21} color={COLORS.white} />
            </TouchableOpacity>

            <View style={styles.brand}>
              <View style={styles.logo}>
                <Text style={styles.logoText}>A</Text>
              </View>
              <Text style={styles.brandText}>
                LANGUAGE <Text style={styles.brandAccent}>GALAXY</Text>
              </Text>
            </View>

            <View style={styles.stepBadge}>
              <Text style={styles.stepBadgeText}>01 / 03</Text>
            </View>
          </View>

          {/* PROGRESS BAR */}
          <View style={styles.progressSection}>
            <View style={styles.progressTrack}>
              <View style={styles.progressFill} />
            </View>
            <Text style={styles.progressLabel}>STEP 01 OF 03</Text>
          </View>

          {/* MAIN CONTENT */}
          <View
            style={[
              styles.mainContent,
              isDesktop && styles.mainContentDesktop,
            ]}
          >
            {/* LEFT INTRODUCTION */}
            <View
              style={[
                styles.introSection,
                isDesktop && styles.introDesktop,
              ]}
            >
              <View style={styles.eyebrow}>
                <Ionicons name="planet-outline" size={15} color={COLORS.cyan} />
                <Text style={styles.eyebrowText}>START YOUR JOURNEY</Text>
              </View>

              <Text style={styles.mainHeading}>
                Which language{"\n"}do you want to{"\n"}
                <Text style={styles.headingAccent}>learn?</Text>
              </Text>

              <Text style={styles.description}>
                Every language opens a new world. Choose the one you would
                love to explore.
              </Text>

              <View style={styles.infoRow}>
                <Ionicons
                  name="globe-outline"
                  size={19}
                  color={COLORS.cyan}
                />
                <Text style={styles.infoText}>
                  10 languages available
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons
                  name="sparkles-outline"
                  size={19}
                  color={COLORS.violet}
                />
                <Text style={styles.infoText}>
                  Your learning journey starts here
                </Text>
              </View>
            </View>

            {/* LANGUAGE SELECTION CARD */}
            <View
              style={[
                styles.selectionPanel,
                isDesktop && styles.panelDesktop,
              ]}
            >
              <View style={styles.panelHeader}>
                <View>
                  <Text style={styles.panelTitle}>Choose your language</Text>
                  <Text style={styles.panelSubtitle}>
                    Select the language you want to learn
                  </Text>
                </View>

                <View style={styles.countBadge}>
                  <Text style={styles.countText}>10 LANGUAGES</Text>
                </View>
              </View>

              <View style={styles.languageGrid}>
                {LANGUAGES.map((language) => {
                  const isSelected = selectedLanguage === language.name;

                  return (
                    <TouchableOpacity
                      key={language.name}
                      activeOpacity={0.8}
                      onPress={() => setSelectedLanguage(language.name)}
                      style={[
                        styles.languageCard,
                        isSmall && styles.languageCardSmall,
                        isSelected && styles.languageCardSelected,
                      ]}
                    >
                      <Text style={styles.flag}>{language.flag}</Text>

                      <View style={styles.languageTextContainer}>
                        <Text
                          style={[
                            styles.languageName,
                            isSelected && styles.selectedLanguageName,
                          ]}
                        >
                          {language.name}
                        </Text>
                        <Text
                          numberOfLines={1}
                          style={styles.languageSubtitle}
                        >
                          {language.subtitle}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.radio,
                          isSelected && styles.radioSelected,
                        ]}
                      >
                        {isSelected && <View style={styles.radioDot} />}
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* SELECTED LANGUAGE */}
              <View style={styles.selectedInfo}>
                <View style={styles.selectedInfoIcon}>
                  <Ionicons
                    name="checkmark-circle"
                    size={19}
                    color={COLORS.cyan}
                  />
                </View>
                <Text style={styles.selectedInfoText}>
                  Selected:{" "}
                  <Text style={styles.selectedInfoHighlight}>
                    {selectedLanguage}
                  </Text>
                </Text>
              </View>

              {/* CONTINUE BUTTON */}
              <TouchableOpacity
                style={styles.continueButton}
                onPress={handleContinue}
                activeOpacity={0.85}
              >
                <Text style={styles.continueText}>Continue</Text>
                <Ionicons
                  name="arrow-forward"
                  size={19}
                  color={COLORS.white}
                />
              </TouchableOpacity>

              <Text style={styles.bottomHint}>
                You can change your learning preferences later.
              </Text>
            </View>
          </View>

          <Text style={styles.footerText}>
            MADE FOR CURIOUS MINDS · LANGUAGE GALAXY
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 35,
  },

  container: {
    width: "100%",
    maxWidth: 1336,
    alignSelf: "center",
  },

  decorCircleTop: {
    position: "absolute",
    width: 330,
    height: 330,
    borderRadius: 165,
    backgroundColor: "#21165B",
    opacity: 0.65,
    top: -180,
    right: -80,
  },

  decorCircleBottom: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#17154A",
    opacity: 0.45,
    bottom: -130,
    left: -100,
  },

  /* HEADER */

  header: {
    height: 88,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
  },

  backButton: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#171B43",
    borderWidth: 1,
    borderColor: "#3B416C",
    alignItems: "center",
    justifyContent: "center",
  },

  brand: {
    position: "absolute",
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
  },

  logo: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: COLORS.purple,
    justifyContent: "center",
    alignItems: "center",
  },

  logoText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "900",
  },

  brandText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },

  brandAccent: {
    color: COLORS.cyan,
  },

  stepBadge: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: "#171B43",
    borderWidth: 1,
    borderColor: "#3B416C",
  },

  stepBadgeText: {
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: "700",
  },

  /* PROGRESS */

  progressSection: {
    marginTop: 7,
    marginBottom: 48,
  },

  progressTrack: {
    width: "100%",
    height: 5,
    borderRadius: 10,
    backgroundColor: "#292D51",
    overflow: "hidden",
  },

  progressFill: {
    width: "33.33%",
    height: "100%",
    borderRadius: 10,
    backgroundColor: COLORS.violet,
  },

  progressLabel: {
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.7,
    textAlign: "right",
    marginTop: 9,
  },

  /* MAIN LAYOUT */

  mainContent: {
    width: "100%",
    gap: 30,
  },

  mainContentDesktop: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 55,
  },

  introSection: {
    paddingTop: 12,
  },

  introDesktop: {
    flex: 1,
    paddingTop: 20,
    maxWidth: 430,
  },

  eyebrow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 20,
  },

  eyebrowText: {
    color: COLORS.cyan,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.4,
  },

  mainHeading: {
    color: COLORS.white,
    fontSize: 43,
    lineHeight: 52,
    fontWeight: "900",
    letterSpacing: -1.5,
  },

  headingAccent: {
    color: COLORS.violet,
  },

  description: {
    color: COLORS.secondary,
    fontSize: 14,
    lineHeight: 23,
    marginTop: 19,
    maxWidth: 370,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    marginTop: 22,
  },

  infoText: {
    color: COLORS.secondary,
    fontSize: 12,
  },

  /* SELECTION PANEL */

  selectionPanel: {
    width: "100%",
    backgroundColor: COLORS.card,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 23,
  },

  panelDesktop: {
    flex: 1.35,
    maxWidth: 720,
  },

  panelHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
    gap: 10,
  },

  panelTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "800",
  },

  panelSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 6,
  },

  countBadge: {
    backgroundColor: "#211B49",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
  },

  countText: {
    color: COLORS.violet,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  /* LANGUAGE CARDS */

  languageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },

  languageCard: {
    width: "48.5%",
    minHeight: 75,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#30365E",
    backgroundColor: COLORS.cardLight,
    gap: 10,
  },

  languageCardSmall: {
    width: "100%",
  },

  languageCardSelected: {
    borderColor: COLORS.violet,
    borderWidth: 1.7,
    backgroundColor: "#211B49",
  },

  flag: {
    fontSize: 27,
  },

  languageTextContainer: {
    flex: 1,
    minWidth: 0,
  },

  languageName: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "700",
  },

  selectedLanguageName: {
    color: COLORS.violet,
  },

  languageSubtitle: {
    color: COLORS.muted,
    fontSize: 9,
    marginTop: 5,
  },

  radio: {
    width: 17,
    height: 17,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: "#646B91",
    alignItems: "center",
    justifyContent: "center",
  },

  radioSelected: {
    borderColor: COLORS.violet,
  },

  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.violet,
  },

  /* SELECTED LANGUAGE */

  selectedInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 23,
    gap: 9,
  },

  selectedInfoIcon: {
    alignItems: "center",
    justifyContent: "center",
  },

  selectedInfoText: {
    color: COLORS.secondary,
    fontSize: 11,
  },

  selectedInfoHighlight: {
    color: COLORS.cyan,
    fontWeight: "800",
  },

  /* BUTTON */

  continueButton: {
    height: 49,
    borderRadius: 12,
    backgroundColor: COLORS.purple,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginTop: 21,
  },

  continueText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "800",
  },

  bottomHint: {
    color: COLORS.muted,
    textAlign: "center",
    fontSize: 10,
    marginTop: 13,
  },

  footerText: {
    color: "#666C96",
    fontSize: 9,
    letterSpacing: 1.5,
    textAlign: "center",
    marginTop: 45,
    marginBottom: 15,
  },
});
