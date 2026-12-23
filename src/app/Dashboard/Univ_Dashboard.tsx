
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
import GrammarScreen from "../../features/grammar/GrammarScreen";
import SpeakingScreen from "../../features/speaking/SpeakingScreen";
import ListeningScreen from "../../features/listening/ListeningScreen";
import ReadingScreen from "../../features/reading/ReadingScreen";

const COLORS = {
  background: "#F8F3FC",
  white: "#FFFFFF",
  pink: "#D85F9A",
  pinkDark: "#BD477F",
  pinkLight: "#FCE5F1",
  lavender: "#EDE3F8",
  lavenderLight: "#F7F1FC",
  navy: "#352F48",
  text: "#2D3A50",
  muted: "#8790A3",
  border: "#EFE5F2",
  green: "#69A895",
  blue: "#8FAEDB",
  gold: "#D9B36A",
};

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

const goalLabels: Record<string, string> = {
  career: "Career",
  university: "University",
  test: "Test preparation",
  travel: "Travel",
  fun: "For fun",
  other: "Other",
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

const modules = [
  {
    id: "vocabulary",
    title: "Vocabulary",
    subtitle: "Build your word bank",
    icon: "book-outline" as const,
    color: "#FCE5F1",
  },
  {
    id: "grammar",
    title: "Grammar",
    subtitle: "Master sentence structure",
    icon: "create-outline" as const,
    color: "#EDE3F8",
  },
  {
    id: "speaking",
    title: "Speaking",
    subtitle: "Build speaking confidence",
    icon: "chatbubble-outline" as const,
    color: "#FBE9E9",
  },
  {
    id: "listening",
    title: "Listening",
    subtitle: "Train your listening skills",
    icon: "headset-outline" as const,
    color: "#E4F1EB",
  },
  {
    id: "reading",
    title: "Reading",
    subtitle: "Explore stories and articles",
    icon: "reader-outline" as const,
    color: "#E7EDFA",
  },
];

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
  const isCompact = width < 600;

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

  const lang = languageInfo[selectedLanguage] || languageInfo.English;

  const displayGoals = selectedGoals.map(
    (goal) => goalLabels[goal] || goal
  );

  const activeLabel =
    menuItems.find((item) => item.id === activeMenu)?.label ||
    (activeMenu === "progress" ? "My Progress" : "Settings");

  const chooseMenu = (id: string) => {
    setActiveMenu(id);
    setDrawerOpen(false);
  };

  const Sidebar = () => (
    <View style={styles.sidebar}>
      <View style={styles.brand}>
        <View style={styles.brandIcon}>
          <Ionicons name="leaf-outline" size={25} color={COLORS.white} />
        </View>
        <Text style={styles.brandName}>LearnBee</Text>
      </View>

      <Text style={styles.menuCaption}>MAIN MENU</Text>

      {menuItems.map((item) => {
        const active = activeMenu === item.id;

        return (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.8}
            style={[styles.menuItem, active && styles.menuItemActive]}
            onPress={() => chooseMenu(item.id)}
          >
            <Ionicons
              name={item.icon}
              size={20}
              color={active ? COLORS.pinkDark : COLORS.muted}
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

      <Text style={[styles.menuCaption, styles.personalCaption]}>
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
          color={activeMenu === "progress" ? COLORS.pinkDark : COLORS.muted}
        />
        <Text
          style={[
            styles.menuLabel,
            activeMenu === "progress" && styles.menuLabelActive,
          ]}
        >
          My Progress
        </Text>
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
          color={activeMenu === "settings" ? COLORS.pinkDark : COLORS.muted}
        />
        <Text
          style={[
            styles.menuLabel,
            activeMenu === "settings" && styles.menuLabelActive,
          ]}
        >
          Settings
        </Text>
      </TouchableOpacity>

      <View style={styles.sidebarBottom}>
        <View style={styles.sidebarAvatar}>
          <Ionicons name="person-outline" size={21} color={COLORS.pink} />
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
  }: {
    title: string;
    subtitle: string;
    icon: keyof typeof Ionicons.glyphMap;
    id: string;
    accent: string;
  }) => (
    <TouchableOpacity
      activeOpacity={0.85}
      style={styles.skillCard}
      onPress={() => chooseMenu(id)}
    >
      <View style={[styles.skillIcon, { backgroundColor: accent }]}>
        <Ionicons name={icon} size={23} color={COLORS.pinkDark} />
      </View>

      <View style={styles.skillInfo}>
        <Text style={styles.skillTitle}>{title}</Text>
        <Text style={styles.skillSubtitle}>{subtitle}</Text>
      </View>

      <Ionicons
        name="arrow-forward-circle-outline"
        size={23}
        color={COLORS.pink}
      />
    </TouchableOpacity>
  );

  const renderDashboard = () => (
    <>
      <View style={styles.welcomeRow}>
        <View style={styles.welcomeTextWrap}>
          <Text style={styles.welcomeOverline}>YOUR LEARNING SPACE</Text>
          <Text style={styles.welcomeTitle}>Welcome back!</Text>
          <Text style={styles.welcomeSubtitle}>
            Every little step brings you closer to fluency.
          </Text>
        </View>

        <View style={styles.levelBadge}>
          <Ionicons
            name="ribbon-outline"
            size={17}
            color={COLORS.pinkDark}
          />
          <Text style={styles.levelText}>{selectedLevel}</Text>
        </View>
      </View>

      <View style={styles.heroCard}>
        <View style={styles.heroContent}>
          <View style={styles.courseBadge}>
            <View style={styles.courseDot} />
            <Text style={styles.heroEyebrow}>YOUR CURRENT COURSE</Text>
          </View>

          <Text style={styles.heroTitle}>{selectedLanguage}</Text>
          <Text style={styles.heroNative}>
            {lang.native}  ·  {lang.greeting}
          </Text>

          <Text style={styles.heroDescription}>
            Learn new words, understand grammar and become more confident
            with your {selectedLanguage} journey.
          </Text>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.heroButton}
            onPress={() => chooseMenu("vocabulary")}
          >
            <Text style={styles.heroButtonText}>Start learning</Text>
            <Ionicons
              name="arrow-forward"
              size={17}
              color={COLORS.white}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.heroArtwork}>
          <View style={styles.heroCircleOuter} />
          <View style={styles.heroCircleInner} />
          <Text style={styles.heroFlag}>{lang.flag}</Text>
          <View style={styles.heroSparkle}>
            <Ionicons name="sparkles" size={20} color={COLORS.gold} />
          </View>
        </View>
      </View>

      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionTitle}>Your learning overview</Text>
          <Text style={styles.sectionSub}>
            Your activity will appear here as you learn.
          </Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <View style={styles.statTopRow}>
            <View style={styles.statIconPink}>
              <Ionicons
                name="book-outline"
                size={21}
                color={COLORS.pinkDark}
              />
            </View>
            <Text style={styles.statTag}>VOCABULARY</Text>
          </View>
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Words learned</Text>
        </View>

        <View style={styles.statCard}>
          <View style={styles.statTopRow}>
            <View style={styles.statIconBlue}>
              <Ionicons
                name="time-outline"
                size={21}
                color="#6888B7"
              />
            </View>
            <Text style={styles.statTag}>ACTIVITY</Text>
          </View>
          <Text style={styles.statValue}>0 min</Text>
          <Text style={styles.statLabel}>Study time</Text>
        </View>

        <View style={styles.statCard}>
          <View style={styles.statTopRow}>
            <View style={styles.statIconGold}>
              <Ionicons
                name="flame-outline"
                size={21}
                color="#B98937"
              />
            </View>
            <Text style={styles.statTag}>CONSISTENCY</Text>
          </View>
          <Text style={styles.statValue}>0 days</Text>
          <Text style={styles.statLabel}>Learning streak</Text>
        </View>
      </View>

      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionTitle}>Explore your modules</Text>
          <Text style={styles.sectionSub}>
            Choose a skill and keep learning.
          </Text>
        </View>

        <View style={styles.moduleCountBadge}>
          <Text style={styles.moduleCount}>05 MODULES</Text>
        </View>
      </View>

      <View style={styles.skillsGrid}>
        {modules.map((module) => (
          <SectionCard
            key={module.id}
            id={module.id}
            title={module.title}
            subtitle={module.subtitle}
            icon={module.icon}
            accent={module.color}
          />
        ))}
      </View>

      {displayGoals.length > 0 && (
        <View style={styles.goalsPanel}>
          <View style={styles.goalHeader}>
            <View>
              <Text style={styles.sectionTitle}>Your learning goals</Text>
              <Text style={styles.sectionSub}>
                What you're working towards.
              </Text>
            </View>

            <View style={styles.goalHeaderIcon}>
              <Ionicons
                name="flag-outline"
                size={22}
                color={COLORS.pink}
              />
            </View>
          </View>

          <View style={styles.goalWrap}>
            {displayGoals.map((goal, index) => (
              <View key={`${goal}-${index}`} style={styles.goalChip}>
                <Ionicons
                  name="checkmark-circle"
                  size={16}
                  color={COLORS.pinkDark}
                />
                <Text style={styles.goalText}>{goal}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </>
  );

  const renderPlaceholder = () => (
    <View style={styles.modulePanel}>
      <View style={styles.moduleIcon}>
        <Ionicons
          name={
            activeMenu === "progress"
              ? "stats-chart-outline"
              : "settings-outline"
          }
          size={31}
          color={COLORS.pink}
        />
      </View>

      <Text style={styles.moduleTitle}>{activeLabel}</Text>

      <Text style={styles.moduleSubtitle}>
        This section is ready for its next development stage.
        Your selected language is {selectedLanguage}.
      </Text>

      <TouchableOpacity
        style={styles.backDashboard}
        onPress={() => chooseMenu("dashboard")}
      >
        <Ionicons name="arrow-back" size={18} color={COLORS.white} />
        <Text style={styles.backDashboardText}>Back to dashboard</Text>
      </TouchableOpacity>
    </View>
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
                  activeOpacity={0.8}
                >
                  <Ionicons name="menu" size={24} color={COLORS.text} />
                </TouchableOpacity>
              )}

              <View>
                <Text style={styles.topTitle}>{activeLabel}</Text>
                <Text style={styles.topSubtitle}>
                  LearnBee  /  {activeLabel}
                </Text>
              </View>
            </View>

            <View style={styles.topActions}>
              <View style={styles.languagePill}>
                <Text style={styles.languagePillText}>
                  {lang.flag}  {selectedLanguage}
                </Text>
              </View>

              <View style={styles.notificationButton}>
                <Ionicons
                  name="notifications-outline"
                  size={21}
                  color={COLORS.pinkDark}
                />
              </View>
            </View>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              styles.content,
              isCompact && styles.compactContent,
            ]}
          >
            {activeMenu === "dashboard" ? (
              renderDashboard()
            ) : activeMenu === "vocabulary" ? (
              <VocabularyScreen
                languageCode={languageCodeMap[selectedLanguage] || "en"}
                languageName={selectedLanguage}
              />
            ) : activeMenu === "grammar" ? (
              <GrammarScreen languageName={selectedLanguage} />
            ) : activeMenu === "speaking" ? (
              <SpeakingScreen languageName={selectedLanguage} />
            ) : activeMenu === "listening" ? (
              <ListeningScreen languageName={selectedLanguage} />
            ) : activeMenu === "reading" ? (
              <ReadingScreen languageName={selectedLanguage} />
            ) : (
              renderPlaceholder()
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
  },
  sidebar: {
    width: 250,
    backgroundColor: COLORS.white,
    paddingHorizontal: 19,
    paddingTop: 28,
    paddingBottom: 20,
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    paddingHorizontal: 6,
    marginBottom: 43,
  },
  brandIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: COLORS.pink,
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: {
    fontSize: 24,
    fontWeight: "900",
    color: COLORS.navy,
    letterSpacing: -0.8,
  },
  menuCaption: {
    color: "#A18CA8",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.6,
    marginLeft: 11,
    marginBottom: 13,
  },
  personalCaption: {
    marginTop: 31,
  },
  menuItem: {
    height: 49,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    gap: 13,
    marginBottom: 6,
    position: "relative",
  },
  menuItemActive: {
    backgroundColor: COLORS.pinkLight,
  },
  menuLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.muted,
  },
  menuLabelActive: {
    color: COLORS.pinkDark,
    fontWeight: "800",
  },
  activeMark: {
    position: "absolute",
    right: 0,
    width: 4,
    height: 25,
    backgroundColor: COLORS.pink,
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
    width: 41,
    height: 41,
    borderRadius: 14,
    backgroundColor: COLORS.pinkLight,
    alignItems: "center",
    justifyContent: "center",
  },
  profileName: {
    color: COLORS.text,
    fontWeight: "800",
    fontSize: 13,
  },
  profileSub: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 3,
  },
  main: {
    flex: 1,
    minWidth: 0,
  },
  topbar: {
    minHeight: 82,
    backgroundColor: COLORS.white,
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
    color: COLORS.text,
    fontSize: 19,
    fontWeight: "800",
  },
  topSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 4,
  },
  topActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  languagePill: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: COLORS.pinkLight,
  },
  languagePillText: {
    fontSize: 12,
    color: COLORS.pinkDark,
    fontWeight: "800",
  },
  notificationButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.lavenderLight,
    alignItems: "center",
    justifyContent: "center",
  },
  mobileMenuButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.pinkLight,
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
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  content: {
    padding: 29,
    paddingBottom: 55,
    width: "100%",
    maxWidth: 1300,
    alignSelf: "center",
  },
  compactContent: {
    padding: 16,
    paddingBottom: 35,
  },
  welcomeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 14,
    marginBottom: 23,
  },
  welcomeTextWrap: {
    flex: 1,
    minWidth: 220,
  },
  welcomeOverline: {
    color: COLORS.pinkDark,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.8,
  },
  welcomeTitle: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: "900",
    marginTop: 7,
    letterSpacing: -0.7,
  },
  welcomeSubtitle: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 6,
    lineHeight: 20,
  },
  levelBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: COLORS.pinkLight,
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  levelText: {
    color: COLORS.pinkDark,
    fontWeight: "800",
    fontSize: 12,
  },
  heroCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 25,
    padding: 27,
    marginBottom: 31,
    borderWidth: 1,
    borderColor: COLORS.border,
    minHeight: 245,
    overflow: "hidden",
  },
  heroContent: {
    flex: 1,
    zIndex: 2,
  },
  courseBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  courseDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.green,
  },
  heroEyebrow: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.5,
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: 34,
    fontWeight: "900",
    marginTop: 12,
  },
  heroNative: {
    color: COLORS.pink,
    fontSize: 16,
    fontWeight: "700",
    marginTop: 4,
  },
  heroDescription: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 12,
    maxWidth: 410,
  },
  heroButton: {
    backgroundColor: COLORS.pink,
    borderRadius: 13,
    paddingHorizontal: 18,
    paddingVertical: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 11,
    alignSelf: "flex-start",
    marginTop: 19,
  },
  heroButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "800",
  },
  heroArtwork: {
    width: 190,
    height: 190,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  heroCircleOuter: {
    position: "absolute",
    width: 165,
    height: 165,
    borderRadius: 83,
    backgroundColor: COLORS.lavender,
  },
  heroCircleInner: {
    position: "absolute",
    width: 125,
    height: 125,
    borderRadius: 63,
    backgroundColor: "#F8EAF4",
  },
  heroFlag: {
    fontSize: 77,
    zIndex: 2,
  },
  heroSparkle: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 3,
  },
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 17,
    gap: 10,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: "900",
  },
  sectionSub: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 5,
    lineHeight: 18,
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    minWidth: 150,
    backgroundColor: COLORS.white,
    borderRadius: 19,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 7,
  },
  statIconPink: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.pinkLight,
    alignItems: "center",
    justifyContent: "center",
  },
  statIconBlue: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#E8EFFA",
    alignItems: "center",
    justifyContent: "center",
  },
  statIconGold: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#F8EEDD",
    alignItems: "center",
    justifyContent: "center",
  },
  statTag: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.8,
  },
  statValue: {
    color: COLORS.text,
    fontSize: 25,
    fontWeight: "900",
    marginTop: 17,
  },
  statLabel: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 4,
  },
  moduleCountBadge: {
    backgroundColor: COLORS.pinkLight,
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  moduleCount: {
    color: COLORS.pinkDark,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.7,
  },
  skillsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
  },
  skillCard: {
    width: "48%",
    flexGrow: 1,
    minWidth: 230,
    minHeight: 105,
    backgroundColor: COLORS.white,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },
  skillIcon: {
    width: 49,
    height: 49,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  skillInfo: {
    flex: 1,
  },
  skillTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "900",
  },
  skillSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 5,
  },
  goalsPanel: {
    backgroundColor: COLORS.white,
    borderRadius: 21,
    padding: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 29,
  },
  goalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  goalHeaderIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.pinkLight,
    alignItems: "center",
    justifyContent: "center",
  },
  goalWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
    marginTop: 17,
  },
  goalChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: COLORS.pinkLight,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 12,
  },
  goalText: {
    color: COLORS.pinkDark,
    fontSize: 12,
    fontWeight: "700",
  },
  modulePanel: {
    backgroundColor: COLORS.white,
    borderRadius: 23,
    padding: 35,
    alignItems: "center",
    marginTop: 25,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  moduleIcon: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: COLORS.pinkLight,
    alignItems: "center",
    justifyContent: "center",
  },
  moduleTitle: {
    fontSize: 26,
    fontWeight: "900",
    color: COLORS.text,
    marginTop: 20,
  },
  moduleSubtitle: {
    fontSize: 13,
    color: COLORS.muted,
    textAlign: "center",
    lineHeight: 22,
    marginTop: 10,
    maxWidth: 420,
  },
  backDashboard: {
    backgroundColor: COLORS.pink,
    borderRadius: 13,
    paddingHorizontal: 18,
    paddingVertical: 13,
    flexDirection: "row",
    gap: 9,
    alignItems: "center",
    marginTop: 23,
  },
  backDashboardText: {
    color: COLORS.white,
    fontWeight: "800",
    fontSize: 13,
  },
});
