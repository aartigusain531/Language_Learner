
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  useWindowDimensions,
} from "react-native";

import { useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import VocabularyScreen from "../../features/vocabulary/components/VocabularyScreen";

const languageCodeMap: Record<string, string> = {
  English: "en",
  Japanese: "ja",
  French: "fr",
  Spanish: "es",
  Korean: "ko",
  German: "de",
  Italian: "it",
  Hindi: "hi",
  Thai: "th",
  Dutch: "nl",
};

type MenuItem = {
  id: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const menuItems: MenuItem[] = [
  { id: "dashboard", label: "Dashboard", icon: "grid-outline" },
  { id: "vocabulary", label: "Vocabulary", icon: "book-outline" },
  { id: "grammar", label: "Grammar", icon: "create-outline" },
  { id: "speaking", label: "Speaking", icon: "chatbubble-outline" },
  { id: "listening", label: "Listening", icon: "headset-outline" },
  { id: "reading", label: "Reading", icon: "reader-outline" },
];

const goalLabels: Record<string, string> = {
  career: "Career",
  university: "University",
  test: "Test preparation",
  travel: "Travel",
  fun: "For fun",
  other: "Other",
};

const languageInfo: Record<
  string,
  { native: string; flag: string; greeting: string }
> = {
  English: { native: "English", flag: "🇬🇧", greeting: "Hello!" },
  Japanese: { native: "日本語", flag: "🇯🇵", greeting: "こんにちは!" },
  French: { native: "Français", flag: "🇫🇷", greeting: "Bonjour!" },
  Spanish: { native: "Español", flag: "🇪🇸", greeting: "¡Hola!" },
  Korean: { native: "한국어", flag: "🇰🇷", greeting: "안녕하세요!" },
  German: { native: "Deutsch", flag: "🇩🇪", greeting: "Hallo!" },
  Italian: { native: "Italiano", flag: "🇮🇹", greeting: "Ciao!" },
  Hindi: { native: "हिन्दी", flag: "🇮🇳", greeting: "नमस्ते!" },
  Thai: { native: "ภาษาไทย", flag: "🇹🇭", greeting: "สวัสดี!" },
  Dutch: { native: "Nederlands", flag: "🇳🇱", greeting: "Hallo!" },
};

const COLORS = {
  background: "#080B2B",
  sidebar: "#0D1135",
  surface: "#111536",
  card: "#151A3E",
  cardLight: "#1B214B",
  cardHover: "#222952",

  white: "#FFFFFF",
  purple: "#713CEB",
  violet: "#A65CFF",
  cyan: "#55DDF5",
  pink: "#F36BCE",

  text: "#FFFFFF",
  muted: "#AEB3D4",
  mutedDark: "#858BB5",
  border: "#30365E",

  green: "#55D6B0",
  blue: "#55DDF5",
  gold: "#FFC978",

  softPurple: "#292052",
  softBlue: "#163D4D",
  softPink: "#382047",
  softGold: "#44351E",
  panelLight: "#171D43",
};

function getParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default function UniversalDashboard() {
  const params = useLocalSearchParams<{
    language?: string | string[];
    level?: string | string[];
    goals?: string | string[];
  }>();

  const { width } = useWindowDimensions();

  const isDesktop = width >= 900;
  const isSmallMobile = width < 380;

  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const selectedLanguage = getParam(params.language) || "Korean";
  const selectedLevel = getParam(params.level) || "Beginner";

  let selectedGoals: string[] = [];

  try {
    const parsed = JSON.parse(getParam(params.goals) || "[]");
    if (Array.isArray(parsed)) selectedGoals = parsed;
  } catch {
    selectedGoals = [];
  }

  const lang =
    languageInfo[selectedLanguage] || languageInfo.English;

  const displayGoals = selectedGoals.map(
    (goal) => goalLabels[goal] || goal
  );

  const activeLabel =
    menuItems.find((item) => item.id === activeMenu)?.label ||
    (activeMenu === "progress"
      ? "My Progress"
      : activeMenu === "settings"
      ? "Settings"
      : "Dashboard");

  const chooseMenu = (id: string) => {
    setActiveMenu(id);
    setDrawerOpen(false);
  };

  const Sidebar = () => (
    <View style={styles.sidebar}>
      <View style={styles.brand}>
        <View style={styles.brandIcon}>
          <Text style={styles.brandEmoji}>👽</Text>
        </View>

        <View>
          <Text style={styles.brandName}>Language</Text>
          <Text style={styles.brandAccent}>Galaxy</Text>
        </View>
      </View>

      <Text style={styles.menuCaption}>WORKSPACE</Text>

      {menuItems.map((item) => {
        const active = activeMenu === item.id;

        return (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.menuItem,
              active && styles.menuItemActive,
            ]}
            onPress={() => chooseMenu(item.id)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={item.icon}
              size={20}
              color={active ? COLORS.cyan : COLORS.muted}
            />

            <Text
              style={[
                styles.menuLabel,
                active && styles.menuLabelActive,
              ]}
            >
              {item.label}
            </Text>

            {active && <View style={styles.activeMark} />}
          </TouchableOpacity>
        );
      })}

      <Text style={[styles.menuCaption, { marginTop: 30 }]}>
        PERSONAL
      </Text>

      <TouchableOpacity
        style={[
          styles.menuItem,
          activeMenu === "progress" && styles.menuItemActive,
        ]}
        onPress={() => chooseMenu("progress")}
      >
        <Ionicons
          name="stats-chart-outline"
          size={20}
          color={
            activeMenu === "progress" ? COLORS.cyan : COLORS.muted
          }
        />

        <Text
          style={[
            styles.menuLabel,
            activeMenu === "progress" && styles.menuLabelActive,
          ]}
        >
          My Progress
        </Text>

        {activeMenu === "progress" && (
          <View style={styles.activeMark} />
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.menuItem,
          activeMenu === "settings" && styles.menuItemActive,
        ]}
        onPress={() => chooseMenu("settings")}
      >
        <Ionicons
          name="settings-outline"
          size={20}
          color={
            activeMenu === "settings" ? COLORS.cyan : COLORS.muted
          }
        />

        <Text
          style={[
            styles.menuLabel,
            activeMenu === "settings" && styles.menuLabelActive,
          ]}
        >
          Settings
        </Text>

        {activeMenu === "settings" && (
          <View style={styles.activeMark} />
        )}
      </TouchableOpacity>

      <View style={styles.sidebarBottom}>
        <View style={styles.sidebarAvatar}>
          <Ionicons
            name="person-outline"
            size={21}
            color={COLORS.cyan}
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.profileName}>Learner</Text>
          <Text style={styles.profileSub}>Personal account</Text>
        </View>

        <Ionicons
          name="ellipsis-horizontal"
          size={20}
          color={COLORS.muted}
        />
      </View>
    </View>
  );

  const SectionCard = ({
    title,
    subtitle,
    icon,
    id,
    accent,
    iconColor,
  }: {
    title: string;
    subtitle: string;
    icon: keyof typeof Ionicons.glyphMap;
    id: string;
    accent: string;
    iconColor: string;
  }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.skillCard}
      onPress={() => chooseMenu(id)}
    >
      <View
        style={[
          styles.skillIcon,
          { backgroundColor: accent },
        ]}
      >
        <Ionicons name={icon} size={23} color={iconColor} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.skillTitle}>{title}</Text>
        <Text style={styles.skillSubtitle}>{subtitle}</Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={18}
        color={COLORS.mutedDark}
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.appLayout}>
        {isDesktop && <Sidebar />}

        {!isDesktop && drawerOpen && (
          <View style={styles.mobileDrawer}>
            <Sidebar />
          </View>
        )}

        <View style={styles.main}>
          <View style={styles.topbar}>
            <View style={styles.topLeft}>
              {!isDesktop && (
                <TouchableOpacity
                  style={styles.mobileMenuButton}
                  onPress={() => setDrawerOpen(!drawerOpen)}
                >
                  <Ionicons
                    name="menu"
                    size={24}
                    color={COLORS.white}
                  />
                </TouchableOpacity>
              )}

              <View>
                <Text style={styles.topTitle}>{activeLabel}</Text>

                <Text style={styles.topSubtitle}>
                  Learning workspace / {activeLabel}
                </Text>
              </View>
            </View>

            <View style={styles.topActions}>
              <View style={styles.languagePill}>
                <Text style={styles.languagePillText}>
                  {lang.flag} {selectedLanguage}
                </Text>
              </View>

              <TouchableOpacity style={styles.notificationButton}>
                <Ionicons
                  name="notifications-outline"
                  size={21}
                  color={COLORS.cyan}
                />
                <View style={styles.notificationDot} />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              styles.content,
              { paddingHorizontal: isSmallMobile ? 15 : 25 },
            ]}
          >
            {activeMenu === "dashboard" ? (
              <>
                {/* Welcome section */}

                <View style={styles.welcomeRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.welcomeOverline}>
                      YOUR LEARNING UNIVERSE
                    </Text>

                    <Text style={styles.welcomeTitle}>
                      Welcome back.
                    </Text>

                    <Text style={styles.welcomeSubtitle}>
                      Make today a meaningful step forward.
                    </Text>
                  </View>

                  <View style={styles.levelBadge}>
                    <Ionicons
                      name="ribbon-outline"
                      size={16}
                      color={COLORS.cyan}
                    />

                    <Text style={styles.levelText}>
                      {selectedLevel}
                    </Text>
                  </View>
                </View>

                {/* Course hero */}

                <View style={styles.heroCard}>
                  <View style={styles.heroGlow} />

                  <View style={styles.heroContent}>
                    <Text style={styles.heroEyebrow}>
                      YOUR CURRENT COURSE
                    </Text>

                    <Text style={styles.heroTitle}>
                      {selectedLanguage}
                    </Text>

                    <Text style={styles.heroNative}>
                      {lang.native} · {lang.greeting}
                    </Text>

                    <Text style={styles.heroDescription}>
                      Explore a new language, build your skills,
                      and discover a whole new world of learning.
                    </Text>

                    <TouchableOpacity
                      style={styles.heroButton}
                      onPress={() => chooseMenu("vocabulary")}
                    >
                      <Text style={styles.heroButtonText}>
                        Begin learning
                      </Text>

                      <Ionicons
                        name="arrow-forward"
                        size={17}
                        color={COLORS.white}
                      />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.heroFlagWrap}>
                    <View style={styles.heroOrbit} />
                    <Text style={styles.heroFlag}>{lang.flag}</Text>
                  </View>
                </View>

                {/* Statistics */}

                <View style={styles.statsRow}>
                  <View style={styles.statCard}>
                    <View style={styles.statIconPurple}>
                      <Ionicons
                        name="book-outline"
                        size={20}
                        color={COLORS.violet}
                      />
                    </View>

                    <Text style={styles.statValue}>0</Text>
                    <Text style={styles.statLabel}>Words learned</Text>
                  </View>

                  <View style={styles.statCard}>
                    <View style={styles.statIconBlue}>
                      <Ionicons
                        name="time-outline"
                        size={20}
                        color={COLORS.cyan}
                      />
                    </View>

                    <Text style={styles.statValue}>0 min</Text>
                    <Text style={styles.statLabel}>Study time</Text>
                  </View>

                  <View style={styles.statCard}>
                    <View style={styles.statIconGold}>
                      <Ionicons
                        name="flame-outline"
                        size={20}
                        color={COLORS.gold}
                      />
                    </View>

                    <Text style={styles.statValue}>0 days</Text>
                    <Text style={styles.statLabel}>Learning streak</Text>
                  </View>
                </View>

                {/* Learning modules */}

                <View style={styles.sectionHeading}>
                  <View>
                    <Text style={styles.sectionTitle}>
                      Learning modules
                    </Text>

                    <Text style={styles.sectionSub}>
                      Choose a skill and start exploring
                    </Text>
                  </View>

                  <Text style={styles.moduleCount}>05 MODULES</Text>
                </View>

                <View style={styles.skillsGrid}>
                  <SectionCard
                    title="Vocabulary"
                    subtitle="Build your word bank"
                    icon="book-outline"
                    accent={COLORS.softPurple}
                    iconColor={COLORS.violet}
                    id="vocabulary"
                  />

                  <SectionCard
                    title="Grammar"
                    subtitle="Understand sentence structure"
                    icon="reader-outline"
                    accent="#26305A"
                    iconColor={COLORS.cyan}
                    id="grammar"
                  />

                  <SectionCard
                    title="Speaking"
                    subtitle="Practice conversations"
                    icon="chatbubble-outline"
                    accent={COLORS.softPink}
                    iconColor={COLORS.pink}
                    id="speaking"
                  />

                  <SectionCard
                    title="Listening"
                    subtitle="Improve comprehension"
                    icon="headset-outline"
                    accent={COLORS.softBlue}
                    iconColor={COLORS.cyan}
                    id="listening"
                  />

                  <SectionCard
                    title="Reading"
                    subtitle="Read with confidence"
                    icon="newspaper-outline"
                    accent="#26305A"
                    iconColor={COLORS.violet}
                    id="reading"
                  />
                </View>

                {/* Goals */}

                {displayGoals.length > 0 && (
                  <View style={styles.goalsPanel}>
                    <View style={styles.goalHeader}>
                      <View>
                        <Text style={styles.sectionTitle}>
                          Your objectives
                        </Text>

                        <Text style={styles.sectionSub}>
                          What you're learning toward
                        </Text>
                      </View>

                      <Ionicons
                        name="flag-outline"
                        size={23}
                        color={COLORS.cyan}
                      />
                    </View>

                    <View style={styles.goalWrap}>
                      {displayGoals.map((goal, index) => (
                        <View
                          key={`${goal}-${index}`}
                          style={styles.goalChip}
                        >
                          <Ionicons
                            name="checkmark-circle-outline"
                            size={15}
                            color={COLORS.cyan}
                          />

                          <Text style={styles.goalText}>{goal}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
              </>
            ) : activeMenu === "vocabulary" ? (
              <VocabularyScreen
                languageCode={
                  languageCodeMap[selectedLanguage] || "en"
                }
                languageName={selectedLanguage}
              />
            ) : (
              <View style={styles.modulePanel}>
                <View style={styles.moduleIcon}>
                  <Ionicons
                    name={
                      menuItems.find(
                        (item) => item.id === activeMenu
                      )?.icon || "settings-outline"
                    }
                    size={30}
                    color={COLORS.cyan}
                  />
                </View>

                <Text style={styles.moduleTitle}>
                  {activeLabel}
                </Text>

                <Text style={styles.moduleSubtitle}>
                  This area is ready to connect to its lessons.
                  Your selected language is {selectedLanguage}.
                </Text>

                <TouchableOpacity
                  style={styles.backDashboard}
                  onPress={() => chooseMenu("dashboard")}
                >
                  <Ionicons
                    name="arrow-back"
                    size={18}
                    color={COLORS.white}
                  />

                  <Text style={styles.backDashboardText}>
                    Back to dashboard
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  appLayout: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: COLORS.background,
  },

  // Sidebar

  sidebar: {
    width: 245,
    backgroundColor: COLORS.sidebar,
    paddingHorizontal: 18,
    paddingTop: 27,
    paddingBottom: 18,
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
  },

  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    paddingHorizontal: 7,
    marginBottom: 42,
  },

  brandIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: COLORS.purple,
    alignItems: "center",
    justifyContent: "center",
  },

  brandEmoji: {
    fontSize: 25,
  },

  brandName: {
    fontSize: 19,
    fontWeight: "800",
    color: COLORS.white,
    letterSpacing: -0.5,
  },

  brandAccent: {
    fontSize: 19,
    fontWeight: "800",
    color: COLORS.cyan,
    marginTop: -3,
  },

  menuCaption: {
    color: COLORS.mutedDark,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.8,
    marginLeft: 10,
    marginBottom: 13,
  },

  menuItem: {
    height: 48,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    gap: 13,
    marginBottom: 5,
    position: "relative",
  },

  menuItemActive: {
    backgroundColor: COLORS.softPurple,
    borderWidth: 1,
    borderColor: "#6549A5",
  },

  menuLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.muted,
  },

  menuLabelActive: {
    color: COLORS.cyan,
    fontWeight: "800",
  },

  activeMark: {
    position: "absolute",
    right: 0,
    width: 3,
    height: 23,
    backgroundColor: COLORS.cyan,
    borderRadius: 5,
  },

  sidebarBottom: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: "auto",
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 18,
  },

  sidebarAvatar: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: COLORS.softPurple,
    alignItems: "center",
    justifyContent: "center",
  },

  profileName: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 13,
  },

  profileSub: {
    color: COLORS.mutedDark,
    fontSize: 11,
    marginTop: 3,
  },

  // Main layout

  main: {
    flex: 1,
    minWidth: 0,
    backgroundColor: COLORS.background,
  },

  topbar: {
    minHeight: 82,
    backgroundColor: COLORS.sidebar,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingHorizontal: 25,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  topLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  topTitle: {
    color: COLORS.white,
    fontSize: 19,
    fontWeight: "800",
  },

  topSubtitle: {
    color: COLORS.mutedDark,
    fontSize: 12,
    marginTop: 4,
  },

  topActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  languagePill: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: COLORS.softPurple,
    borderWidth: 1,
    borderColor: "#6549A5",
  },

  languagePillText: {
    fontSize: 13,
    color: COLORS.cyan,
    fontWeight: "700",
  },

  notificationButton: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    position: "relative",
  },

  notificationDot: {
    position: "absolute",
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: COLORS.pink,
    top: 9,
    right: 10,
  },

  mobileMenuButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    alignItems: "center",
    justifyContent: "center",
  },

  mobileDrawer: {
    position: "absolute",
    zIndex: 20,
    left: 0,
    top: 0,
    bottom: 0,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },

  content: {
    paddingTop: 27,
    paddingBottom: 50,
    width: "100%",
    maxWidth: 1250,
    alignSelf: "center",
  },

  // Welcome

  welcomeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
    flexWrap: "wrap",
    gap: 12,
  },

  welcomeOverline: {
    color: COLORS.cyan,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
  },

  welcomeTitle: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: "800",
    marginTop: 7,
  },

  welcomeSubtitle: {
    color: COLORS.muted,
    fontSize: 14,
    marginTop: 6,
  },

  levelBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: COLORS.softPurple,
    borderWidth: 1,
    borderColor: "#6549A5",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },

  levelText: {
    color: COLORS.cyan,
    fontWeight: "700",
    fontSize: 12,
  },

  // Hero

  heroCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.panelLight,
    borderWidth: 1,
    borderColor: "#393D70",
    borderRadius: 22,
    padding: 27,
    marginBottom: 22,
    overflow: "hidden",
    minHeight: 235,
    position: "relative",
  },

  heroGlow: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "#292052",
    right: -80,
    top: -95,
    opacity: 0.9,
  },

  heroContent: {
    flex: 1,
    zIndex: 2,
  },

  heroEyebrow: {
    color: COLORS.cyan,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.7,
  },

  heroTitle: {
    color: COLORS.white,
    fontSize: 33,
    fontWeight: "800",
    marginTop: 8,
  },

  heroNative: {
    color: COLORS.violet,
    fontSize: 16,
    marginTop: 4,
  },

  heroDescription: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 12,
    maxWidth: 390,
  },

  heroButton: {
    backgroundColor: COLORS.purple,
    borderRadius: 12,
    paddingHorizontal: 17,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    alignSelf: "flex-start",
    marginTop: 18,
  },

  heroButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "800",
  },

  heroFlagWrap: {
    width: 145,
    height: 145,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },

  heroFlag: {
    fontSize: 75,
    zIndex: 2,
  },

  heroOrbit: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: COLORS.softPurple,
    borderWidth: 1,
    borderColor: "#6549A5",
  },

  // Statistics

  statsRow: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 32,
    flexWrap: "wrap",
  },

  statCard: {
    flex: 1,
    minWidth: 140,
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 19,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  statIconPurple: {
    backgroundColor: COLORS.softPurple,
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  statIconBlue: {
    backgroundColor: COLORS.softBlue,
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  statIconGold: {
    backgroundColor: COLORS.softGold,
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  statValue: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: "800",
    marginTop: 16,
  },

  statLabel: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 4,
  },

  // Learning modules

  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  sectionTitle: {
    color: COLORS.white,
    fontSize: 19,
    fontWeight: "800",
  },

  sectionSub: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 5,
  },

  moduleCount: {
    color: COLORS.cyan,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },

  skillsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
  },

  skillCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 16,
    minHeight: 100,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    width: "48%",
    flexGrow: 1,
  },

  skillIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  skillTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "800",
  },

  skillSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 5,
  },

  // Goals

  goalsPanel: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 27,
  },

  goalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  goalWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
    marginTop: 15,
  },

  goalChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: COLORS.softPurple,
    borderWidth: 1,
    borderColor: "#51417E",
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 12,
  },

  goalText: {
    color: COLORS.cyan,
    fontSize: 12,
    fontWeight: "700",
  },

  // Other module pages

  modulePanel: {
    backgroundColor: COLORS.card,
    borderRadius: 22,
    padding: 35,
    alignItems: "center",
    marginTop: 25,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  moduleIcon: {
    width: 70,
    height: 70,
    borderRadius: 20,
    backgroundColor: COLORS.softPurple,
    borderWidth: 1,
    borderColor: "#51417E",
    alignItems: "center",
    justifyContent: "center",
  },

  moduleTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.white,
    marginTop: 20,
  },

  moduleSubtitle: {
    fontSize: 14,
    color: COLORS.muted,
    textAlign: "center",
    lineHeight: 22,
    marginTop: 10,
    maxWidth: 420,
  },

  backDashboard: {
    backgroundColor: COLORS.purple,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 13,
    flexDirection: "row",
    gap: 9,
    alignItems: "center",
    marginTop: 22,
  },

  backDashboardText: {
    color: COLORS.white,
    fontWeight: "800",
    fontSize: 13,
  },
});
