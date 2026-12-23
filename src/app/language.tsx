
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Pressable,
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
  pink: "#F36BCE",
  white: "#FFFFFF",
  secondary: "#AEB3D4",
  muted: "#858BB5",
  border: "#30365E",
};

const LANGUAGES = [
  { name: "English", flag: "🇬🇧", native: "English" },
  { name: "Spanish", flag: "🇪🇸", native: "Español" },
  { name: "French", flag: "🇫🇷", native: "Français" },
  { name: "Japanese", flag: "🇯🇵", native: "日本語" },
  { name: "German", flag: "🇩🇪", native: "Deutsch" },
  { name: "Korean", flag: "🇰🇷", native: "한국어" },
  { name: "Italian", flag: "🇮🇹", native: "Italiano" },
  { name: "Hindi", flag: "🇮🇳", native: "हिन्दी" },
  { name: "Thai", flag: "🇹🇭", native: "ไทย" },
  { name: "Dutch", flag: "🇳🇱", native: "Nederlands" },
];

export default function LanguageScreen() {
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const { width } = useWindowDimensions();

  const isMobile = width < 600;
  const isDesktop = width >= 950;

  const contentWidth = Math.min(width - (isMobile ? 32 : 56), 1160);

  const selected = LANGUAGES.find(
    (item) => item.name === selectedLanguage
  );

  const handleContinue = () => {
    router.push({
      pathname: "/level",
      params: { language: selectedLanguage },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      {/* Galaxy background */}
      <View pointerEvents="none" style={styles.background}>
        <View style={styles.glowOne} />
        <View style={styles.glowTwo} />
        <View style={styles.glowThree} />

        <View style={[styles.planet, isMobile && styles.smallPlanet]}>
          <View style={styles.planetRing} />
        </View>

        <Text style={styles.star1}>✦</Text>
        <Text style={styles.star2}>✧</Text>
        <Text style={styles.star3}>✦</Text>
        <Text style={styles.star4}>✧</Text>
        <Text style={styles.star5}>✦</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.content, { maxWidth: contentWidth }]}>

          {/* Header */}
          <View style={styles.topBar}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
              activeOpacity={0.75}
            >
              <Ionicons
                name="arrow-back"
                size={19}
                color={COLORS.white}
              />
            </TouchableOpacity>

            <View style={styles.brand}>
              <View style={styles.brandIcon}>
                <Text style={styles.brandLetter}>A</Text>
              </View>

              <Text style={styles.brandName}>
                LANGUAGE{" "}
                <Text style={styles.brandAccent}>GALAXY</Text>
              </Text>
            </View>

            <View style={styles.stepBadge}>
              <Text style={styles.stepText}>01 / 03</Text>
            </View>
          </View>

          {/* Progress */}
          <View style={styles.progressSection}>
            <View style={styles.progressTrack}>
              <View style={styles.progressFill} />
            </View>

            <Text style={styles.progressLabel}>
              STEP 01 OF 03
            </Text>
          </View>

          {/* Main layout */}
          <View
            style={[
              styles.mainLayout,
              isDesktop && styles.desktopLayout,
            ]}
          >

            {/* Introduction */}
            <View
              style={[
                styles.introSection,
                isDesktop && styles.desktopIntro,
              ]}
            >
              <View style={styles.eyebrow}>
                <Ionicons
                  name="planet-outline"
                  size={16}
                  color={COLORS.cyan}
                />

                <Text style={styles.eyebrowText}>
                  YOUR LEARNING JOURNEY
                </Text>
              </View>

              <Text
                style={[
                  styles.heading,
                  {
                    fontSize: isMobile ? 36 : 46,
                    lineHeight: isMobile ? 44 : 55,
                  },
                ]}
              >
                Choose your{"\n"}
                <Text style={styles.headingAccent}>
                  universe.
                </Text>
              </Text>

              <Text style={styles.subtitle}>
                Every language is a new world to explore.
                Where would you like to begin?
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
                  One language. Endless possibilities.
                </Text>
              </View>

              {isDesktop && (
                <View style={styles.introDecoration}>
                  <View style={styles.orbitOuter}>
                    <View style={styles.orbitInner}>
                      <Text style={styles.globeEmoji}>🌍</Text>
                    </View>
                  </View>

                  <Text style={styles.decorationText}>
                    Explore. Learn. Connect.
                  </Text>

                  <View style={styles.miniStars}>
                    <Text style={styles.miniStar}>✦</Text>
                    <Text style={styles.miniStarTwo}>✧</Text>
                    <Text style={styles.miniStarThree}>✦</Text>
                  </View>
                </View>
              )}
            </View>

            {/* Language selection panel */}
            <View
              style={[
                styles.selectionPanel,
                isDesktop && styles.desktopSelection,
              ]}
            >
              <View style={styles.sectionHeader}>
                <View>
                  <Text style={styles.sectionTitle}>
                    Explore languages
                  </Text>

                  <Text style={styles.sectionSubtitle}>
                    Select one language to get started
                  </Text>
                </View>

                <View style={styles.countBadge}>
                  <Text style={styles.countText}>
                    10 LANGUAGES
                  </Text>
                </View>
              </View>

              {/* Language cards */}
              <View style={styles.languageGrid}>
                {LANGUAGES.map((language) => {
                  const isSelected =
                    selectedLanguage === language.name;

                  return (
                    <Pressable
                      key={language.name}
                      onPress={() =>
                        setSelectedLanguage(language.name)
                      }
                      accessibilityRole="button"
                      accessibilityLabel={language.name}
                      accessibilityState={{ selected: isSelected }}
                      style={({ pressed }) => [
                        styles.languageCard,
                        {
                          width: isMobile ? "48%" : "31.5%",
                          minHeight: isMobile ? 112 : 125,
                        },
                        isSelected && styles.selectedCard,
                        pressed && styles.pressedCard,
                      ]}
                    >
                      <View style={styles.cardTop}>
                        <Text style={styles.flag}>
                          {language.flag}
                        </Text>

                        <View
                          style={[
                            styles.checkCircle,
                            isSelected && styles.selectedCheck,
                          ]}
                        >
                          {isSelected && (
                            <Ionicons
                              name="checkmark"
                              size={13}
                              color={COLORS.white}
                            />
                          )}
                        </View>
                      </View>

                      <Text
                        style={[
                          styles.languageName,
                          isSelected && styles.selectedLanguageName,
                        ]}
                      >
                        {language.name}
                      </Text>

                      <View style={styles.cardBottom}>
                        <Text
                          style={[
                            styles.nativeName,
                            isSelected && styles.selectedNative,
                          ]}
                        >
                          {language.native}
                        </Text>

                        <Ionicons
                          name="arrow-forward"
                          size={14}
                          color={
                            isSelected
                              ? COLORS.cyan
                              : COLORS.muted
                          }
                        />
                      </View>
                    </Pressable>
                  );
                })}
              </View>

              {/* Selected language */}
              <View style={styles.selectedInfo}>
                <View style={styles.selectedInfoIcon}>
                  <Ionicons
                    name="globe-outline"
                    size={21}
                    color={COLORS.cyan}
                  />
                </View>

                <View style={styles.selectedInfoText}>
                  <Text style={styles.selectedLabel}>
                    YOUR SELECTED LANGUAGE
                  </Text>

                  <Text style={styles.selectedValue}>
                    {selected?.flag} {selectedLanguage}
                  </Text>
                </View>

                <Ionicons
                  name="checkmark-circle"
                  size={23}
                  color={COLORS.cyan}
                />
              </View>

              {/* Continue */}
              <Pressable
                onPress={handleContinue}
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.continueButton,
                  pressed && styles.continuePressed,
                ]}
              >
                <Text style={styles.continueText}>
                  Continue to your level
                </Text>

                <View style={styles.arrowCircle}>
                  <Ionicons
                    name="arrow-forward"
                    size={19}
                    color={COLORS.white}
                  />
                </View>
              </Pressable>

              <Text style={styles.footer}>
                ✦ One language. Endless possibilities. ✦
              </Text>
            </View>
          </View>

          <Text style={styles.desktopFooter}>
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

  background: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },

  glowOne: {
    position: "absolute",
    width: 380,
    height: 380,
    borderRadius: 190,
    backgroundColor: "#30216D",
    opacity: 0.42,
    top: -230,
    right: -120,
  },

  glowTwo: {
    position: "absolute",
    width: 350,
    height: 350,
    borderRadius: 175,
    backgroundColor: COLORS.purple,
    opacity: 0.14,
    bottom: 20,
    left: -190,
  },

  glowThree: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#174D85",
    opacity: 0.17,
    bottom: -130,
    right: -100,
  },

  planet: {
    position: "absolute",
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: COLORS.purple,
    opacity: 0.28,
    top: "32%",
    right: -55,
    alignItems: "center",
    justifyContent: "center",
  },

  smallPlanet: {
    width: 75,
    height: 75,
    borderRadius: 38,
    top: "45%",
    right: -45,
  },

  planetRing: {
    width: 145,
    height: 36,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: COLORS.violet,
    transform: [{ rotate: "-25deg" }],
  },

  star1: {
    position: "absolute",
    top: "14%",
    left: "8%",
    color: COLORS.cyan,
    fontSize: 23,
  },

  star2: {
    position: "absolute",
    top: "42%",
    left: "5%",
    color: COLORS.violet,
    fontSize: 22,
  },

  star3: {
    position: "absolute",
    top: "60%",
    right: "7%",
    color: COLORS.pink,
    fontSize: 24,
  },

  star4: {
    position: "absolute",
    bottom: "12%",
    left: "20%",
    color: COLORS.cyan,
    fontSize: 20,
  },

  star5: {
    position: "absolute",
    bottom: "20%",
    right: "17%",
    color: COLORS.violet,
    fontSize: 17,
  },

  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 35,
  },

  content: {
    width: "100%",
    alignSelf: "center",
  },

  topBar: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 30,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#171A43",
    borderWidth: 1,
    borderColor: "#454975",
    justifyContent: "center",
    alignItems: "center",
  },

  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  brandIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: COLORS.purple,
    alignItems: "center",
    justifyContent: "center",
  },

  brandLetter: {
    color: COLORS.white,
    fontWeight: "900",
    fontSize: 17,
  },

  brandName: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
  },

  brandAccent: {
    color: COLORS.cyan,
  },

  stepBadge: {
    backgroundColor: "#171A43",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#454975",
  },

  stepText: {
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: "800",
  },

  progressSection: {
    marginBottom: 35,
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
    letterSpacing: 1.5,
    textAlign: "right",
    marginTop: 9,
  },

  mainLayout: {
    width: "100%",
  },

  desktopLayout: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 42,
  },

  introSection: {
    marginBottom: 30,
  },

  desktopIntro: {
    flex: 0.85,
    marginBottom: 0,
    paddingTop: 18,
  },

  eyebrow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 17,
  },

  eyebrowText: {
    color: COLORS.cyan,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
  },

  heading: {
    color: COLORS.white,
    fontWeight: "900",
    letterSpacing: -1.5,
  },

  headingAccent: {
    color: COLORS.violet,
  },

  subtitle: {
    color: COLORS.secondary,
    fontSize: 14,
    lineHeight: 23,
    marginTop: 15,
    maxWidth: 350,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    marginTop: 20,
  },

  infoText: {
    color: COLORS.secondary,
    fontSize: 12,
  },

  introDecoration: {
    marginTop: 42,
    alignItems: "flex-start",
  },

  orbitOuter: {
    width: 165,
    height: 165,
    borderRadius: 83,
    borderWidth: 1,
    borderColor: "#454075",
    alignItems: "center",
    justifyContent: "center",
  },

  orbitInner: {
    width: 125,
    height: 125,
    borderRadius: 63,
    backgroundColor: "#211A50",
    borderWidth: 1,
    borderColor: COLORS.violet,
    alignItems: "center",
    justifyContent: "center",
  },

  globeEmoji: {
    fontSize: 65,
  },

  decorationText: {
    color: COLORS.cyan,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginTop: 18,
  },

  miniStars: {
    position: "absolute",
    width: 210,
    height: 190,
  },

  miniStar: {
    position: "absolute",
    color: COLORS.cyan,
    fontSize: 23,
    right: 8,
    top: 5,
  },

  miniStarTwo: {
    position: "absolute",
    color: COLORS.pink,
    fontSize: 25,
    left: 5,
    top: 55,
  },

  miniStarThree: {
    position: "absolute",
    color: COLORS.violet,
    fontSize: 20,
    right: 20,
    bottom: 0,
  },

  selectionPanel: {
    width: "100%",
    backgroundColor: "rgba(17, 21, 54, 0.92)",
    borderRadius: 23,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 18,
  },

  desktopSelection: {
    flex: 1.5,
    padding: 24,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
    gap: 8,
  },

  sectionTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "800",
  },

  sectionSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },

  countBadge: {
    backgroundColor: "#201B4B",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 9,
  },

  countText: {
    color: COLORS.violet,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.5,
  },

  languageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },

  languageCard: {
    backgroundColor: COLORS.cardLight,
    borderRadius: 16,
    borderWidth: 1.2,
    borderColor: COLORS.border,
    padding: 13,
    justifyContent: "space-between",
  },

  selectedCard: {
    backgroundColor: "#211A50",
    borderColor: COLORS.violet,
    borderWidth: 2,
    shadowColor: COLORS.purple,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },

  pressedCard: {
    transform: [{ scale: 0.97 }],
    opacity: 0.85,
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  flag: {
    fontSize: 27,
  },

  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.2,
    borderColor: "#555B85",
    alignItems: "center",
    justifyContent: "center",
  },

  selectedCheck: {
    backgroundColor: COLORS.purple,
    borderColor: COLORS.violet,
  },

  languageName: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 9,
  },

  selectedLanguageName: {
    color: COLORS.cyan,
  },

  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },

  nativeName: {
    color: COLORS.muted,
    fontSize: 10,
  },

  selectedNative: {
    color: "#B9A5FF",
  },

  selectedInfo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#171B43",
    borderWidth: 1,
    borderColor: "#454975",
    borderRadius: 15,
    padding: 13,
    marginTop: 22,
  },

  selectedInfoIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#202653",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  selectedInfoText: {
    flex: 1,
  },

  selectedLabel: {
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },

  selectedValue: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "800",
    marginTop: 4,
  },

  continueButton: {
    minHeight: 57,
    backgroundColor: COLORS.purple,
    borderRadius: 16,
    marginTop: 17,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: COLORS.purple,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },

  continuePressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },

  continueText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "800",
  },

  arrowCircle: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: "#925AFF",
    alignItems: "center",
    justifyContent: "center",
  },

  footer: {
    color: "#777DAA",
    textAlign: "center",
    fontSize: 10,
    marginTop: 22,
  },

  desktopFooter: {
    color: "#777DAA",
    textAlign: "center",
    fontSize: 9,
    letterSpacing: 1.5,
    marginTop: 35,
    marginBottom: 15,
  },
});
