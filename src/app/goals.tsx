
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
  useWindowDimensions,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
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

const GOALS = [
  {
    id: "career",
    title: "Career",
    subtitle: "Improve language skills for work",
    icon: "briefcase-outline",
  },
  {
    id: "university",
    title: "University",
    subtitle: "Learn for academic purposes",
    icon: "school-outline",
  },
  {
    id: "test",
    title: "Test Preparation",
    subtitle: "Prepare for language exams",
    icon: "document-text-outline",
  },
  {
    id: "travel",
    title: "Travel",
    subtitle: "Communicate while travelling",
    icon: "airplane-outline",
  },
  {
    id: "fun",
    title: "For Fun",
    subtitle: "Explore a new language",
    icon: "happy-outline",
  },
  {
    id: "other",
    title: "Other",
    subtitle: "Learn for my own reasons",
    icon: "sparkles-outline",
  },
];

export default function LearningGoalsScreen() {
  const params = useLocalSearchParams<{
    language?: string | string[];
    level?: string | string[];
  }>();

  const { width } = useWindowDimensions();

  const selectedLanguage = Array.isArray(params.language)
    ? params.language[0]
    : params.language || "English";

  const selectedLevel = Array.isArray(params.level)
    ? params.level[0]
    : params.level || "beginner";

  const isDesktop = width >= 900;
  const isSmall = width < 480;

  const [selected, setSelected] = useState<string[]>([
    "career",
    "travel",
  ]);

  const [otherReason, setOtherReason] = useState("");

  const toggleGoal = (id: string) => {
    setSelected((previous) =>
      previous.includes(id)
        ? previous.filter((goal) => goal !== id)
        : [...previous, id]
    );
  };

  const handleContinue = () => {
    if (selected.length === 0) return;

    router.replace({
      pathname: "/Dashboard/Univ_Dashboard",
      params: {
        language: selectedLanguage,
        level: selectedLevel,
        goals: JSON.stringify(selected),
        otherReason: selected.includes("other")
          ? otherReason.trim()
          : "",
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
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>

          {/* HEADER */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
              activeOpacity={0.75}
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
              <Text style={styles.stepBadgeText}>03 / 03</Text>
            </View>
          </View>

          {/* PROGRESS */}
          <View style={styles.progressSection}>
            <View style={styles.progressTrack}>
              <View style={styles.progressFill} />
            </View>

            <Text style={styles.progressLabel}>
              STEP 03 OF 03
            </Text>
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
                <Ionicons
                  name="sparkles-outline"
                  size={15}
                  color={COLORS.cyan}
                />

                <Text style={styles.eyebrowText}>
                  YOUR LEARNING JOURNEY
                </Text>
              </View>

              <Text style={styles.mainHeading}>
                What is your{"\n"}
                <Text style={styles.headingAccent}>
                  learning goal?
                </Text>
              </Text>

              <Text style={styles.description}>
                Choose what motivates you to learn {selectedLanguage}.
                Select one or more goals that match your interests.
              </Text>

              <View style={styles.infoRow}>
                <Ionicons
                  name="compass-outline"
                  size={19}
                  color={COLORS.cyan}
                />

                <Text style={styles.infoText}>
                  Learn with a purpose
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons
                  name="rocket-outline"
                  size={19}
                  color={COLORS.violet}
                />

                <Text style={styles.infoText}>
                  Make progress your way
                </Text>
              </View>
            </View>

            {/* GOALS PANEL */}
            <View
              style={[
                styles.selectionPanel,
                isDesktop && styles.panelDesktop,
              ]}
            >
              <View style={styles.panelHeader}>
                <View>
                  <Text style={styles.panelTitle}>
                    Choose your goals
                  </Text>

                  <Text style={styles.panelSubtitle}>
                    What would you like to achieve?
                  </Text>
                </View>

                <View style={styles.countBadge}>
                  <Text style={styles.countText}>06 GOALS</Text>
                </View>
              </View>

              {/* GOAL CARDS */}
              <View
                style={[
                  styles.goalsGrid,
                  isSmall && styles.goalsGridSmall,
                ]}
              >
                {GOALS.map((goal) => {
                  const isSelected = selected.includes(goal.id);

                  return (
                    <TouchableOpacity
                      key={goal.id}
                      activeOpacity={0.8}
                      onPress={() => toggleGoal(goal.id)}
                      style={[
                        styles.goalCard,
                        isSmall && styles.goalCardSmall,
                        isSelected && styles.goalCardSelected,
                      ]}
                    >
                      <View
                        style={[
                          styles.iconContainer,
                          isSelected && styles.iconContainerSelected,
                        ]}
                      >
                        <Ionicons
                          name={goal.icon as any}
                          size={23}
                          color={
                            isSelected ? COLORS.cyan : COLORS.violet
                          }
                        />
                      </View>

                      <View style={styles.goalText}>
                        <Text
                          style={[
                            styles.goalTitle,
                            isSelected && styles.goalTitleSelected,
                          ]}
                        >
                          {goal.title}
                        </Text>

                        <Text
                          numberOfLines={2}
                          style={styles.goalSubtitle}
                        >
                          {goal.subtitle}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.checkbox,
                          isSelected && styles.checkedBox,
                        ]}
                      >
                        {isSelected && (
                          <Ionicons
                            name="checkmark"
                            size={15}
                            color={COLORS.white}
                          />
                        )}
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* OTHER GOAL TEXT BOX */}
              {selected.includes("other") && (
                <View style={styles.otherInputContainer}>
                  <View style={styles.otherInputHeading}>
                    <View style={styles.otherIcon}>
                      <Ionicons
                        name="create-outline"
                        size={19}
                        color={COLORS.cyan}
                      />
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text style={styles.otherInputTitle}>
                        Tell us your reason
                      </Text>

                      <Text style={styles.otherInputSubtitle}>
                        We'd love to know what motivates you!
                      </Text>
                    </View>
                  </View>

                  <TextInput
                    style={styles.otherTextInput}
                    placeholder={`Why do you want to learn ${selectedLanguage}?`}
                    placeholderTextColor={COLORS.muted}
                    value={otherReason}
                    onChangeText={setOtherReason}
                    multiline
                    textAlignVertical="top"
                    maxLength={300}
                  />

                  <Text style={styles.characterCount}>
                    {otherReason.length}/300 characters
                  </Text>
                </View>
              )}

              {/* CONTINUE BUTTON */}
              <TouchableOpacity
                style={[
                  styles.continueButton,
                  selected.length === 0 && styles.disabledButton,
                ]}
                activeOpacity={0.85}
                onPress={handleContinue}
                disabled={selected.length === 0}
              >
                <Text style={styles.continueText}>
                  Continue
                </Text>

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
    zIndex: 2,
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
    width: "100%",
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

  /* MAIN CONTENT */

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

  /* PANEL */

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

  /* GOAL GRID */

  goalsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },

  goalsGridSmall: {
    flexDirection: "column",
  },

  goalCard: {
    width: "48.5%",
    minHeight: 91,
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#30365E",
    backgroundColor: COLORS.cardLight,
    gap: 10,
  },

  goalCardSmall: {
    width: "100%",
  },

  goalCardSelected: {
    borderColor: COLORS.violet,
    borderWidth: 1.7,
    backgroundColor: "#211B49",
  },

  iconContainer: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: "#25204F",
    justifyContent: "center",
    alignItems: "center",
  },

  iconContainerSelected: {
    backgroundColor: "#30245D",
  },

  goalText: {
    flex: 1,
    minWidth: 0,
  },

  goalTitle: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "800",
  },

  goalTitleSelected: {
    color: COLORS.violet,
  },

  goalSubtitle: {
    color: COLORS.secondary,
    fontSize: 10,
    marginTop: 5,
    lineHeight: 15,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: "#646B91",
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },

  checkedBox: {
    backgroundColor: COLORS.purple,
    borderColor: COLORS.purple,
  },

  /* OTHER GOAL INPUT */

  otherInputContainer: {
    marginTop: 20,
    padding: 17,
    backgroundColor: "#171B43",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.purple,
  },

  otherInputHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 15,
  },

  otherIcon: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: "#25204F",
    justifyContent: "center",
    alignItems: "center",
  },

  otherInputTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "800",
  },

  otherInputSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },

  otherTextInput: {
    minHeight: 105,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    padding: 13,
    color: COLORS.white,
    fontSize: 13,
    lineHeight: 20,
  },

  characterCount: {
    color: COLORS.muted,
    fontSize: 10,
    textAlign: "right",
    marginTop: 8,
  },

  /* CONTINUE */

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

  disabledButton: {
    opacity: 0.5,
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
