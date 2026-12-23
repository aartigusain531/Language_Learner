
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

const COLORS = {
  background: "#080B2B",
  card: "#15183D",
  cardLight: "#201B4B",
  purple: "#713CEB",
  violet: "#A65CFF",
  cyan: "#55DDF5",
  pink: "#F36BCE",
  white: "#FFFFFF",
  muted: "#AEB3D4",
  mutedDark: "#858BB5",
  border: "#30365F",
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

export default function LanguagesScreen() {
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const { width } = useWindowDimensions();

  const isMobile = width < 600;
  const isTablet = width >= 600 && width < 950;
  const isDesktop = width >= 950;

  const contentWidth = Math.min(width - (isMobile ? 32 : 56), 1120);
  const columns = isMobile ? 2 : 3;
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
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <View pointerEvents="none" style={styles.decorCircleTop} />
      <View pointerEvents="none" style={styles.decorCircleBottom} />
      <StatusBar barStyle="light-content" />

      {/* Galaxy background */}
      <View style={styles.background} pointerEvents="none">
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

        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.content, { maxWidth: contentWidth }]}>

          {/* Header */}
          <View style={styles.topBar}>
            <Pressable
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={19} color="#FFFFFF" />
            </Pressable>

            <View style={styles.brand}>
              <View style={styles.brandIcon}>
                <Text style={styles.brandLetter}>A</Text>
              </View>

              <Text style={styles.brandName}>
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
=======
              <Text style={styles.stepText}>01 / 03</Text>
            </View>
          </View>

          {/* Main responsive layout */}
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
                  size={15}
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
                    fontSize: isMobile ? 34 : isTablet ? 39 : 47,
                    lineHeight: isMobile ? 41 : isTablet ? 47 : 55,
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

            {/* Language selection area */}
            <View
              style={[
                styles.selectionSection,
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
>>>>>>> 2ebee382acab317d060cc2b26a48d8006a11c34b
                  </Text>
                </View>

                <View style={styles.countBadge}>
<<<<<<< HEAD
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
=======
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
                          flexBasis: isMobile ? "48%" : "31.5%",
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
                              color="#FFFFFF"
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
                              : COLORS.mutedDark
                          }
                        />
                      </View>
                    </Pressable>
>>>>>>> 2ebee382acab317d060cc2b26a48d8006a11c34b
                  );
                })}
              </View>

<<<<<<< HEAD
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
=======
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

              {/* Continue button */}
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
                    color="#FFFFFF"
                  />
                </View>
              </Pressable>

              {!isDesktop && (
                <Text style={styles.footer}>
                  ✦ One language. Endless possibilities. ✦
                </Text>
              )}
            </View>
          </View>

          {isDesktop && (
            <Text style={styles.desktopFooter}>
              ✦ One language. Endless possibilities. ✦
            </Text>
          )}

>>>>>>> 2ebee382acab317d060cc2b26a48d8006a11c34b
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

<<<<<<< HEAD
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
=======
  background: {
    position: "absolute",
top: 0,
right: 0,
bottom: 0,
left: 0,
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
    marginBottom: 35,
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
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "800",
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
    marginBottom: 32,
  },

  desktopIntro: {
    flex: 0.85,
    marginBottom: 0,
    paddingTop: 18,
  },

  selectionSection: {
    width: "100%",
  },

  desktopSelection: {
    flex: 1.5,
    backgroundColor: "rgba(21, 24, 61, 0.78)",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#30365F",
    padding: 22,
  },

  eyebrow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 15,
  },

  eyebrowText: {
    color: COLORS.cyan,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.6,
  },

  heading: {
    color: COLORS.white,
    fontWeight: "900",
>>>>>>> 2ebee382acab317d060cc2b26a48d8006a11c34b
    letterSpacing: -1.5,
  },

  headingAccent: {
    color: COLORS.violet,
<<<<<<< HEAD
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
=======
  },

  subtitle: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 23,
    marginTop: 15,
    maxWidth: 340,
  },

  introDecoration: {
    marginTop: 45,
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

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  sectionTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "800",
  },

  sectionSubtitle: {
    color: COLORS.mutedDark,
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
>>>>>>> 2ebee382acab317d060cc2b26a48d8006a11c34b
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
<<<<<<< HEAD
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
=======
    columnGap: "2%",
    rowGap: 12,
  },

  languageCard: {
    backgroundColor: COLORS.card,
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
>>>>>>> 2ebee382acab317d060cc2b26a48d8006a11c34b
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  flag: {
    fontSize: 27,
<<<<<<< HEAD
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
=======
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
    color: COLORS.white,
  },

  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },

  nativeName: {
    color: COLORS.mutedDark,
    fontSize: 10,
  },

  selectedNative: {
    color: "#B9A5FF",
  },

  selectedInfo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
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
    color: COLORS.mutedDark,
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
>>>>>>> 2ebee382acab317d060cc2b26a48d8006a11c34b
  },

  radioSelected: {
    borderColor: COLORS.violet,
  },

<<<<<<< HEAD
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
=======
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
    fontSize: 10,
    marginTop: 35,
>>>>>>> 2ebee382acab317d060cc2b26a48d8006a11c34b
  },
});
