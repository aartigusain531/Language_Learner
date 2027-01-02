
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  ScrollView,
  StatusBar,
  useWindowDimensions,
  Image,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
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

// Only the alien character, with transparent background
const alienMascot = require("../../assets/images/alien.png");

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
  const [showLanguages, setShowLanguages] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const { width } = useWindowDimensions();

  const isMobile = width < 600;
  const isDesktop = width >= 950;

  const contentWidth = Math.min(
    width - (isMobile ? 32 : 56),
    1160
  );

  const selected = LANGUAGES.find(
    (item) => item.name === selectedLanguage
  );

  const alienScale = useRef(new Animated.Value(0.7)).current;
  const alienOpacity = useRef(new Animated.Value(0)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;
  const contentTranslate = useRef(new Animated.Value(30)).current;
  const backgroundOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(alienScale, {
        toValue: 1,
        speed: 5,
        bounciness: 9,
        useNativeDriver: true,
      }),
      Animated.timing(alienOpacity, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const openLanguages = () => {
    if (showLanguages) return;

    setShowLanguages(true);

    Animated.parallel([
      Animated.timing(backgroundOpacity, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(contentOpacity, {
        toValue: 1,
        duration: 650,
        useNativeDriver: true,
      }),
      Animated.spring(contentTranslate, {
        toValue: 0,
        speed: 7,
        bounciness: 4,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleContinue = () => {
    router.push({
      pathname: "/level",
      params: { language: selectedLanguage },
    });
  };

  const goBackToAlien = () => {
    setShowLanguages(false);
    contentOpacity.setValue(0);
    contentTranslate.setValue(30);
    backgroundOpacity.setValue(1);
  };

  // Galaxy background
  const GalaxyBackground = () => (
    <View style={styles.background}>
      <View style={styles.glowOne} />
      <View style={styles.glowTwo} />
      <View style={styles.glowThree} />

      <View style={styles.planet}>
        <View style={styles.planetRing} />
      </View>

      <Text style={styles.star1}>✦</Text>
      <Text style={styles.star2}>✧</Text>
      <Text style={styles.star3}>✦</Text>
      <Text style={styles.star4}>✧</Text>
      <Text style={styles.star5}>✦</Text>
    </View>
  );

  // First screen: centred alien welcome
  if (!showLanguages) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />

        <GalaxyBackground />

        <BlurView
          intensity={85}
          tint="dark"
          style={StyleSheet.absoluteFill}
        />

        <View style={styles.welcomeOverlay}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={20}
              color={COLORS.white}
            />
          </TouchableOpacity>

          <Animated.View
            style={[
              styles.welcomeContent,
              {
                opacity: alienOpacity,
                transform: [{ scale: alienScale }],
              },
            ]}
          >
            <Text style={styles.welcomeEyebrow}>
              ✦ WELCOME TO LANGUAGE GALAXY ✦
            </Text>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={openLanguages}
              style={styles.alienTouchable}
            >
              <View style={styles.alienGlow} />

              <Image
                source={alienMascot}
                style={[
                  styles.centerAlien,
                  {
                    width: isMobile ? 210 : 290,
                    height: isMobile ? 210 : 290,
                  },
                ]}
                resizeMode="contain"
              />

              <View style={styles.tapBadge}>
                <Ionicons
                  name="hand-left-outline"
                  size={15}
                  color={COLORS.white}
                />

                <Text style={styles.tapText}>
                  TAP TO START
                </Text>
              </View>
            </TouchableOpacity>

            <View style={styles.welcomeBubble}>
              <Text style={styles.welcomeMessage}>
                Hey, explorer! 👽
              </Text>

              <Text style={styles.welcomeDescription}>
                I'm your galaxy guide. Which language
                would you like to learn?
              </Text>

              <View style={styles.bubbleArrow} />
            </View>

            <Text style={styles.welcomeHint}>
              Tap your alien guide to begin your journey
            </Text>
          </Animated.View>

          <Text style={styles.welcomeFooter}>
            EXPLORE · LEARN · DISCOVER
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // Second screen: language selection
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <GalaxyBackground />

      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          { opacity: backgroundOpacity },
        ]}
      >
        <BlurView
          intensity={85}
          tint="dark"
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.content,
            {
              maxWidth: contentWidth,
              opacity: contentOpacity,
              transform: [
                { translateY: contentTranslate },
              ],
            },
          ]}
        >
          {/* Top navigation */}
          <View style={styles.topBar}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={goBackToAlien}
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
              <View style={styles.miniAlienRow}>
                <Image
                  source={alienMascot}
                  style={styles.smallAlien}
                  resizeMode="contain"
                />

                <View style={styles.miniSpeech}>
                  <Text style={styles.miniSpeechText}>
                    {selectedLanguage === "English"
                      ? "Let's choose your learning universe!"
                      : `Wonderful! Let's explore ${selectedLanguage}!`}
                  </Text>
                </View>
              </View>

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
                      accessibilityState={{
                        selected: isSelected,
                      }}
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
                          isSelected &&
                            styles.selectedLanguageName,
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
        </Animated.View>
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
    ...StyleSheet.absoluteFill,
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

  // Welcome screen
  welcomeOverlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  welcomeContent: {
    alignItems: "center",
    width: "100%",
    maxWidth: 550,
  },

  welcomeEyebrow: {
    color: COLORS.cyan,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 2,
    marginBottom: 25,
    textAlign: "center",
  },

  alienTouchable: {
    alignItems: "center",
    justifyContent: "center",
  },

  alienGlow: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: COLORS.purple,
    opacity: 0.2,
  },

  centerAlien: {
    width: 230,
    height: 230,
  },

  tapBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.purple,
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 30,
    marginTop: 8,
  },

  tapText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  welcomeBubble: {
    backgroundColor: "#171B43",
    borderWidth: 1.5,
    borderColor: COLORS.violet,
    borderRadius: 20,
    paddingHorizontal: 22,
    paddingVertical: 19,
    marginTop: 28,
    width: "100%",
    maxWidth: 390,
    alignItems: "center",
  },

  welcomeMessage: {
    color: COLORS.cyan,
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 9,
  },

  welcomeDescription: {
    color: COLORS.white,
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
  },

  bubbleArrow: {
    position: "absolute",
    top: -9,
    width: 17,
    height: 17,
    backgroundColor: "#171B43",
    borderLeftWidth: 1.5,
    borderTopWidth: 1.5,
    borderColor: COLORS.violet,
    transform: [{ rotate: "45deg" }],
  },

  welcomeHint: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 20,
    textAlign: "center",
  },

  welcomeFooter: {
    position: "absolute",
    bottom: 25,
    color: COLORS.muted,
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: "800",
  },

  // Main content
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

  miniAlienRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
    gap: 10,
  },

  smallAlien: {
    width: 75,
    height: 75,
  },

  miniSpeech: {
    flex: 1,
    backgroundColor: "#171B43",
    borderWidth: 1,
    borderColor: COLORS.violet,
    padding: 12,
    borderRadius: 14,
  },

  miniSpeechText: {
    color: COLORS.white,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "600",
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

  // Language panel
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
