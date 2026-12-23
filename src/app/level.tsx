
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
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";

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

const LEVELS = [
  {
    id: "beginner",
    name: "Beginner",
    code: "A1",
    description: "I'm starting from zero",
    icon: "leaf-outline",
    access: "FREE",
  },
  {
    id: "elementary",
    name: "Elementary",
    code: "A2",
    description: "I know a few basic words",
    icon: "book-outline",
    access: "FREE",
  },
  {
    id: "intermediate",
    name: "Intermediate",
    code: "B1–B2",
    description: "I can chat, but need practice",
    icon: "rocket-outline",
    access: "FREE + PREMIUM",
  },
  {
    id: "advanced",
    name: "Advanced",
    code: "C1–C2",
    description: "I'm ready for fluent conversations",
    icon: "trophy-outline",
    access: "PREMIUM",
  },
];

export default function LevelScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { width } = useWindowDimensions();

  const language = params.language || "English";
  const isDesktop = width >= 900;
  const isSmall = width < 480;

  const [selectedLevel, setSelectedLevel] = useState("beginner");

  const handleContinue = () => {
    router.push({
      pathname: "/goals",
      params: {
        language: String(language),
        level: selectedLevel,
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      <View pointerEvents="none" style={styles.decorCircleTop} />
      <View pointerEvents="none" style={styles.decorCircleBottom} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>

          {/* HEADER */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons
                name="arrow-back"
                size={21}
                color={COLORS.white}
              />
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
              <Text style={styles.stepBadgeText}>02 / 03</Text>
            </View>
          </View>

          {/* PROGRESS */}
          <View style={styles.progressSection}>
            <View style={styles.progressTrack}>
              <View style={styles.progressFill} />
            </View>

            <Text style={styles.progressLabel}>STEP 02 OF 03</Text>
          </View>

          {/* MAIN CONTENT */}
          <View
            style={[
              styles.mainContent,
              isDesktop && styles.mainContentDesktop,
            ]}
          >
            {/* LEFT INTRO */}
            <View
              style={[
                styles.introSection,
                isDesktop && styles.introDesktop,
              ]}
            >
              <View style={styles.eyebrow}>
                <Ionicons
                  name="sparkles-outline"
                  size={15}
                  color={COLORS.cyan}
                />
                <Text style={styles.eyebrowText}>
                  PERSONALIZE YOUR JOURNEY
                </Text>
              </View>

              <Text style={styles.mainHeading}>
                What's your{"\n"}current{"\n"}
                <Text style={styles.headingAccent}>level?</Text>
              </Text>

              <Text style={styles.description}>
                Choose the level that best describes your current
                knowledge. We'll personalize your learning experience.
              </Text>

              <View style={styles.infoRow}>
                <Ionicons
                  name="school-outline"
                  size={19}
                  color={COLORS.cyan}
                />
                <Text style={styles.infoText}>
                  Learn at your own pace
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons
                  name="trending-up-outline"
                  size={19}
                  color={COLORS.violet}
                />
                <Text style={styles.infoText}>
                  Improve step by step
                </Text>
              </View>
            </View>

            {/* LEVEL SELECTION PANEL */}
            <View
              style={[
                styles.selectionPanel,
                isDesktop && styles.panelDesktop,
              ]}
            >
              <View style={styles.panelHeader}>
                <View>
                  <Text style={styles.panelTitle}>
                    Select your level
                  </Text>

                  <Text style={styles.panelSubtitle}>
                    Choose your current language proficiency
                  </Text>
                </View>

                <View style={styles.countBadge}>
                  <Text style={styles.countText}>04 LEVELS</Text>
                </View>
              </View>

              {/* LEVEL CARDS */}
              <View style={styles.levelList}>
                {LEVELS.map((level) => {
                  const isSelected = selectedLevel === level.id;

                  return (
                    <TouchableOpacity
                      key={level.id}
                      activeOpacity={0.8}
                      onPress={() => setSelectedLevel(level.id)}
                      style={[
                        styles.levelCard,
                        isSelected && styles.levelCardSelected,
                      ]}
                    >
                      <View
                        style={[
                          styles.levelIcon,
                          isSelected && styles.levelIconSelected,
                        ]}
                      >
                        <Ionicons
                          name={level.icon as any}
                          size={23}
                          color={
                            isSelected ? COLORS.cyan : COLORS.violet
                          }
                        />
                      </View>

                      <View style={styles.levelTextContainer}>
                        <View style={styles.levelTitleRow}>
                          <Text
                            style={[
                              styles.levelName,
                              isSelected && styles.levelNameSelected,
                            ]}
                          >
                            {level.name}
                          </Text>

                          <Text style={styles.levelCode}>
                            {level.code}
                          </Text>
                        </View>

                        <Text style={styles.levelDescription}>
                          {level.description}
                        </Text>

                        <Text style={styles.accessText}>
                          {level.access}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.radio,
                          isSelected && styles.radioSelected,
                        ]}
                      >
                        {isSelected && (
                          <View style={styles.radioDot} />
                        )}
                      </View>
                    </TouchableOpacity>
                  );
                })}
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
    width: "66.66%",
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

  levelList: {
    gap: 12,
  },

  levelCard: {
    minHeight: 91,
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#30365E",
    backgroundColor: COLORS.cardLight,
    gap: 13,
  },

  levelCardSelected: {
    borderColor: COLORS.violet,
    borderWidth: 1.7,
    backgroundColor: "#211B49",
  },

  levelIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: "#25204F",
    justifyContent: "center",
    alignItems: "center",
  },

  levelIconSelected: {
    backgroundColor: "#30245D",
  },

  levelTextContainer: {
    flex: 1,
    minWidth: 0,
  },

  levelTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    flexWrap: "wrap",
  },

  levelName: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "800",
  },

  levelNameSelected: {
    color: COLORS.violet,
  },

  levelCode: {
    color: COLORS.cyan,
    fontSize: 10,
    fontWeight: "800",
  },

  levelDescription: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 5,
  },

  accessText: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.8,
    marginTop: 7,
  },

  radio: {
    width: 18,
    height: 18,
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

  continueButton: {
    height: 49,
    borderRadius: 12,
    backgroundColor: COLORS.purple,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginTop: 23,
  },

  continueText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "800",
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
