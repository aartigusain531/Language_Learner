
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  useWindowDimensions,
  Switch,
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
};

const COLORS = {
  background: "#ECE0F8",
  white: "#FFFFFF",
  pink: "#D85F9A",
  pinkDark: "#BD477F",
  pinkLight: "#FCE5F1",
  pinkSoft: "#FFF5FA",
  lavender: "#E8D9F5",
  lavenderLight: "#F6EFFB",
  text: "#2D3A50",
  muted: "#7C8BA3",
  border: "#F0D9EC",
  navy: "#352F48",
  green: "#69A895",
  blue: "#8FAEDB",
  gold: "#D9B36A",
};

const getParam = (
  value?: string | string[],
  fallback = ""
) => Array.isArray(value)
  ? value[0] || fallback
  : value || fallback;

export default function UnivDashboard() {
  const { width } = useWindowDimensions();

  const desktop = width >= 1000;
  const compact = width < 600;

  const params = useLocalSearchParams<{
    name?: string | string[];
    email?: string | string[];
    language?: string | string[];
    level?: string | string[];
    goals?: string | string[];
  }>();

  const { width } = useWindowDimensions();
  const isDesktop = width >= 900;

  const [active, setActive] = useState("Dashboard");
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
    (activeMenu === "progress"
      ? "My Progress"
      : activeMenu === "settings"
      ? "Settings"
      : "Dashboard");

  const navigate = (page: string) => {
    setActive(page);
    setDrawerOpen(false);
  };

  // SIDEBAR
  const renderSidebar = () => (
    <View style={styles.sidebar}>
      <View style={styles.brand}>
        <View style={styles.brandIcon}>
          <Ionicons name="globe-outline" size={23} color={COLORS.white} />
        </View>
        <Text style={styles.brandName}>auvyant</Text>
      </View>

      <View style={styles.sideDivider} />

      {menuGroups.map((group) => (
        <View key={group.heading} style={styles.menuGroup}>
          <Text style={styles.menuHeading}>{group.heading}</Text>

        return (
          <TouchableOpacity
            key={item.id}
            style={[styles.menuItem, active && styles.menuItemActive]}
            onPress={() => chooseMenu(item.id)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={item.icon}
              size={20}
              color={active ? COLORS.pink : COLORS.muted}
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

      <View style={styles.sidebarBottom}>
        <View style={styles.sidebarTip}>
          <Ionicons name="sparkles" size={20} color={C.yellow} />
          <Text style={styles.tipTitle}>Keep exploring!</Text>
          <Text style={styles.tipText}>
            A little practice every day makes a difference.
          </Text>
        </View>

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
          color={activeMenu === "progress" ? COLORS.pink : COLORS.muted}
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
          color={activeMenu === "settings" ? COLORS.pink : COLORS.muted}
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
        <Text style={styles.headerTitle}>
          {active === "Dashboard" ? "My learning space" : active}
        </Text>
        <Text style={styles.headerSubtitle}>
          Welcome back, {userName} ✨
        </Text>
      </View>

      <TouchableOpacity style={styles.notificationButton}>
        <Ionicons
          name="notifications-outline"
          size={21}
          color={C.white}
        />
        <View style={styles.notificationDot} />
      </TouchableOpacity>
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
      activeOpacity={0.8}
      style={styles.skillCard}
      onPress={() => chooseMenu(id)}
    >
      <View style={[styles.skillIcon, { backgroundColor: accent }]}>
        <Ionicons name={icon} size={23} color={COLORS.pinkDark} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.skillTitle}>{title}</Text>
        <Text style={styles.skillSubtitle}>{subtitle}</Text>
      </View>
      <Ionicons name="open-outline" size={19} color={COLORS.muted} />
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
        </View>

        <View style={styles.main}>
          <View style={styles.topbar}>
            <View style={styles.topLeft}>
              {!isDesktop && (
                <TouchableOpacity
                  style={styles.mobileMenuButton}
                  onPress={() => setDrawerOpen(!drawerOpen)}
                >
                  <Ionicons name="menu" size={24} color={COLORS.text} />
                </TouchableOpacity>
              )}

              <View>
                <Text style={styles.topTitle}>{activeLabel}</Text>
                <Text style={styles.topSubtitle}>
                  Learning workspace / {activeLabel}
                </Text>
              </View>
            </View>

      <View style={styles.learningGrid}>
        {learningItems.map((item) => (
          <TouchableOpacity
            key={item.title}
            style={[
              styles.learningCard,
              compact && styles.learningCardCompact,
            ]}
            onPress={() => navigate(item.title)}
          >
            <View
              style={[
                styles.learningIcon,
                { backgroundColor: item.bg },
              ]}
            >
              <Ionicons
                name={item.icon as any}
                size={24}
                color={item.color}
              />
            </View>

              <TouchableOpacity style={styles.notificationButton}>
                <Ionicons
                  name="notifications-outline"
                  size={21}
                  color={COLORS.pinkDark}
                />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
          >
            {activeMenu === "dashboard" ? (
              <>
                <View style={styles.welcomeRow}>
                  <View>
                    <Text style={styles.welcomeOverline}>
                      LEARNING OVERVIEW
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
                      color={COLORS.pinkDark}
                    />

                    <Text style={styles.levelText}>
                      {selectedLevel}
                    </Text>
                  </View>
                </View>

                <View style={styles.heroCard}>
                  <View style={{ flex: 1 }}>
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
                      Develop your language skills through focused
                      practice, one step at a time.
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
                    <Text style={styles.heroFlag}>{lang.flag}</Text>
                    <View style={styles.heroDecoration} />
                  </View>
                </View>

                <View style={styles.statsRow}>
                  <View style={styles.statCard}>
                    <View style={styles.statIconTeal}>
                      <Ionicons
                        name="book-outline"
                        size={20}
                        color={COLORS.pinkDark}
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
                        color="#6888B7"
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
                        color="#B98937"
                      />
                    </View>

                    <Text style={styles.statValue}>0 days</Text>
                    <Text style={styles.statLabel}>Learning streak</Text>
                  </View>
                </View>

                <View style={styles.sectionHeading}>
                  <View>
                    <Text style={styles.sectionTitle}>
                      Learning modules
                    </Text>

                    <Text style={styles.sectionSub}>
                      Select a module to continue
                    </Text>
                  </View>

        <TouchableOpacity style={styles.editProfileButton}>
          <Ionicons name="create-outline" size={17} color={C.cyan} />
          <Text style={styles.editProfileText}>Edit profile</Text>
          <Ionicons name="chevron-forward" size={17} color={C.muted} />
        </TouchableOpacity>
      </View>

                <View style={styles.skillsGrid}>
                  <SectionCard
                    title="Vocabulary"
                    subtitle="Build your word bank"
                    icon="book-outline"
                    accent="#FCE5F1"
                    id="vocabulary"
                  />

                  <SectionCard
                    title="Grammar"
                    subtitle="Understand sentence structure"
                    icon="reader-outline"
                    accent="#E8DFF8"
                    id="grammar"
                  />

                  <SectionCard
                    title="Speaking"
                    subtitle="Practice conversations"
                    icon="chatbubble-outline"
                    accent="#FBE3EA"
                    id="speaking"
                  />

                  <SectionCard
                    title="Listening"
                    subtitle="Improve comprehension"
                    icon="headset-outline"
                    accent="#E1F0E8"
                    id="listening"
                  />

                  <SectionCard
                    title="Reading"
                    subtitle="Read with confidence"
                    icon="newspaper-outline"
                    accent="#E9E2F4"
                    id="reading"
                  />
                </View>

      <View style={styles.settingsCard}>
        <Text style={styles.cardOverline}>ACCOUNT</Text>

        {settingRow(
          "lock-closed-outline",
          "Change password",
          "Update your password",
          <Ionicons name="chevron-forward" size={18} color={C.muted} />
        )}

        <View style={styles.divider} />

        {settingRow(
          "shield-checkmark-outline",
          "Privacy and security",
          "Manage your privacy",
          <Ionicons name="chevron-forward" size={18} color={C.muted} />
        )}
      </View>

                      <Ionicons
                        name="flag-outline"
                        size={23}
                        color={COLORS.pink}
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
                            color={COLORS.pinkDark}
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
                languageCode={languageCodeMap[selectedLanguage] || "en"}
                languageName={selectedLanguage}
              />
            ) : (
              <View style={styles.modulePanel}>
                <View style={styles.moduleIcon}>
                  <Ionicons
                    name={
                      menuItems.find((item) => item.id === activeMenu)
                        ?.icon || "settings-outline"
                    }
                    size={30}
                    color={COLORS.pink}
                  />
                </View>

                <Text style={styles.moduleTitle}>{activeLabel}</Text>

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
    backgroundColor: C.bg,
  },
  app: {
    flex: 1,
    flexDirection: "row",
  },

  sidebar: {
    width: 245,
    backgroundColor: COLORS.white,
    paddingHorizontal: 18,
    paddingTop: 27,
    paddingBottom: 18,
    borderRightWidth: 1,
    borderRightColor: C.border,
    paddingHorizontal: 17,
    paddingTop: 24,
    paddingBottom: 15,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    marginBottom: 25,
  },

  brandIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.pink,
    alignItems: "center",
    justifyContent: "center",
  },

  brandName: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.navy,
    letterSpacing: -0.7,
  },

  menuCaption: {
    color: "#A18CA8",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginLeft: 10,
    marginBottom: 12,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    height: 43,
    borderRadius: 11,
    paddingHorizontal: 11,
    marginBottom: 4,
  },

  menuItemActive: {
    backgroundColor: COLORS.pinkLight,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  menuText: {
    color: C.muted,
    fontSize: 11,
    fontWeight: "600",
    flex: 1,
  },

  menuLabelActive: {
    color: COLORS.pinkDark,
    fontWeight: "800",
  },

  activeMark: {
    position: "absolute",
    right: 0,
    width: 3,
    height: 23,
    backgroundColor: COLORS.pink,
    borderRadius: 5,
    backgroundColor: C.cyan,
  },
  sidebarBottom: {
    marginTop: "auto",
  },
  sidebarTip: {
    backgroundColor: "#172540",
    borderRadius: 14,
    padding: 14,
    marginBottom: 17,
    borderWidth: 1,
    borderColor: "#293E5E",
  },
  tipTitle: {
    color: C.white,
    fontSize: 11,
    fontWeight: "800",
    marginTop: 10,
  },
  tipText: {
    color: C.muted,
    fontSize: 9,
    lineHeight: 15,
    marginTop: 5,
  },
  sidebarProfile: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: C.border,
  },
  smallAvatar: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: COLORS.pinkLight,
    alignItems: "center",
    justifyContent: "center",
  },

  profileName: {
    color: COLORS.text,
    fontWeight: "700",
    fontSize: 13,
  },

  profileSub: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: "800",
  },
  sidebarCaption: {
    color: C.muted,
    fontSize: 9,
    marginTop: 3,
  },

  main: {
    flex: 1,
    minWidth: 0,
    backgroundColor: COLORS.background,
  },

  topbar: {
    minHeight: 82,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingHorizontal: 30,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    gap: 13,
  },
  menuButton: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },

  topTitle: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: "800",
  },

  topSubtitle: {
    color: COLORS.muted,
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
    backgroundColor: COLORS.pinkLight,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  languagePillText: {
    fontSize: 13,
    color: COLORS.pinkDark,
    fontWeight: "700",
  },

  notificationButton: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: COLORS.pinkSoft,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  mobileMenuButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.pinkLight,
    alignItems: "center",
    justifyContent: "center",
  },
  notificationDot: {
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
    padding: 30,
    paddingBottom: 50,
    width: "100%",
    minWidth: 0,
    alignItems: "stretch",
  },
  scroll: {
    width: "100%",
    flex: 1,
  },
  page: {
    width: "100%",
    maxWidth: 1500,
    alignSelf: "center",
  },

  welcomeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
    flexWrap: "wrap",
    gap: 12,
  },

  welcomeOverline: {
    color: COLORS.pinkDark,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
  },

  welcomeTitle: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: "800",
    marginTop: 7,
  },
  heroLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: COLORS.pinkLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },

  levelText: {
    color: COLORS.pinkDark,
    fontWeight: "700",
    fontSize: 12,
    textTransform: "capitalize",
  },

  heroCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 22,
    padding: 28,
    marginBottom: 22,
    overflow: "hidden",
    minHeight: 230,
  },

  heroEyebrow: {
    color: COLORS.pinkDark,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.7,
  },

  heroTitle: {
    color: COLORS.text,
    fontSize: 33,
    fontWeight: "800",
  },

  heroNative: {
    color: COLORS.pink,
    fontSize: 16,
    marginTop: 4,
  },

  heroDescription: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 12,
    maxWidth: 360,
  },
  heroButton: {
    backgroundColor: COLORS.pink,
    borderRadius: 12,
    paddingHorizontal: 17,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 10,
    backgroundColor: C.cyan,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 18,
  },
  heroButtonText: {
    color: C.bg,
    fontSize: 11,
    fontWeight: "900",
  },
  heroArtwork: {
    width: "32%",
    minWidth: 130,
    height: 205,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 15,
  },
  orbitInner: {
    width: 110,
    height: 110,
    borderRadius: 100,
    backgroundColor: "#20385A",
    alignItems: "center",
    justifyContent: "center",
  },

  heroDecoration: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: COLORS.lavender,
  },

  statsRow: {
    flexDirection: "row",
    gap: 15,
    marginBottom: 32,
    flexWrap: "wrap",
    gap: 13,
    marginTop: 19,
  },
  statCard: {
    flex: 1,
    minWidth: 145,
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 19,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 15,
    minHeight: 130,
  },

  statIconTeal: {
    backgroundColor: COLORS.pinkLight,
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  statIconBlue: {
    backgroundColor: "#E8DFF8",
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  statIconGold: {
    backgroundColor: "#F8EBDD",
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  statValue: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "800",
    marginTop: 16,
  },
  statLabel: {
    color: C.text,
    fontSize: 10,
    fontWeight: "800",
    marginTop: 5,
  },
  statCaption: {
    color: C.muted,
    fontSize: 9,
    marginTop: 3,
  },

  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 15,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: "800",
  },
  sectionSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 5,
  },
  learningGrid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 13,
  },
  learningCard: {
    flexGrow: 1,
    flexBasis: "30%",
    minWidth: 190,
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 15,
    minHeight: 155,
  },
  learningCardCompact: {
    minWidth: 145,
    flexBasis: "45%",
  },
  learningIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  learningTitle: {
    color: C.white,
    fontSize: 12,
    fontWeight: "900",
  },
  learningSubtitle: {
    color: C.muted,
    fontSize: 9,
    marginTop: 5,
  },

  moduleCount: {
    color: COLORS.pinkDark,
    fontSize: 10,
    fontWeight: "800",
  },
  overline: {
    color: C.cyan,
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: "900",
  },
  pageTitle: {
    color: C.white,
    fontSize: 27,
    fontWeight: "900",
    marginTop: 8,
  },
  pageSubtitle: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 7,
  },
  progressStats: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 13,
    marginTop: 23,
  },

  skillCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 17,
    minHeight: 100,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 14,
    width: "48%",
    flexGrow: 1,
  },

  skillIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  skillTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "800",
  },
  axisText: {
    color: C.muted,
    fontSize: 9,
  },
  graphBars: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "stretch",
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  graphColumn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
  },

  goalsPanel: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 27,
  },
  skillRow: {
    marginTop: 21,
  },
  skillHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  skillNameGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  skillName: {
    color: C.text,
    fontSize: 11,
    fontWeight: "700",
  },
  skillPercent: {
    color: C.muted,
    fontSize: 10,
  },
  skillTrack: {
    height: 6,
    backgroundColor: "#293456",
    borderRadius: 10,
    marginTop: 10,
    overflow: "hidden",
  },
  skillFill: {
    height: "100%",
    borderRadius: 10,
  },
  profileCard: {
    backgroundColor: "#152440",
    borderWidth: 1,
    borderColor: "#34516B",
    borderRadius: 18,
    padding: 19,
    marginTop: 23,
  },
  cardOverline: {
    color: C.cyan,
    fontSize: 9,
    letterSpacing: 1.5,
    fontWeight: "900",
    marginBottom: 12,
  },
  profileDetails: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: COLORS.pinkLight,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 12,
  },

  goalText: {
    color: COLORS.pinkDark,
    fontSize: 12,
    fontWeight: "700",
  },

  modulePanel: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    padding: 35,
    alignItems: "center",
    gap: 9,
    backgroundColor: "#203653",
    borderRadius: 10,
    padding: 11,
    marginTop: 10,
  },
  editProfileText: {
    color: C.cyan,
    fontSize: 10,
    fontWeight: "800",
    flex: 1,
  },
  settingsCard: {
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  moduleIcon: {
    width: 70,
    height: 70,
    borderRadius: 20,
    backgroundColor: COLORS.pinkLight,
    alignItems: "center",
    justifyContent: "center",
  },
  settingTitle: {
    color: C.text,
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.text,
    marginTop: 20,
  },
  divider: {
    height: 1,
    backgroundColor: C.border,
  },
  footer: {
    color: "#687595",
    fontSize: 9,
    letterSpacing: 1,
    textAlign: "center",
    marginTop: 25,
  },

  backDashboard: {
    backgroundColor: COLORS.pink,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 13,
    flexDirection: "row",
    gap: 9,
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
  },
  moduleIcon: {
    width: 75,
    height: 75,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  comingSoon: {
    width: "100%",
    maxWidth: 400,
    alignItems: "center",
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 17,
    padding: 25,
    marginTop: 25,
  },
  comingSoonTitle: {
    color: C.white,
    fontSize: 16,
    fontWeight: "900",
    marginTop: 12,
  },
  comingSoonText: {
    color: C.muted,
    fontSize: 10,
    textAlign: "center",
    marginTop: 7,
  },
  backButton: {
    backgroundColor: C.purple,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 11,
    marginTop: 18,
  },
  backButtonText: {
    color: C.white,
    fontSize: 10,
    fontWeight: "800",
  },
  mobileNav: {
    height: 65,
    backgroundColor: "#101831",
    borderTopWidth: 1,
    borderTopColor: C.border,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  mobileNavItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  mobileNavText: {
    color: C.muted,
    fontSize: 9,
  },
  mobileNavActive: {
    color: C.cyan,
    fontWeight: "900",
  },
  drawerBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.65)",
    zIndex: 10,
  },
  mobileDrawer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: 265,
    backgroundColor: C.sidebar,
    padding: 18,
    paddingTop: 25,
    zIndex: 11,
    elevation: 15,
    borderRightWidth: 1,
    borderRightColor: C.border,
  },
  drawerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 30,
  },
});
