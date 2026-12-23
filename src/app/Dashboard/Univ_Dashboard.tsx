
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

const C = {
  bg: "#080B20",
  sidebar: "#0D142C",
  panel: "#111831",
  card: "#151E3A",
  purple: "#9272FF",
  cyan: "#55DDF5",
  pink: "#F18CCB",
  green: "#5ED6AD",
  yellow: "#FFD27A",
  white: "#FFFFFF",
  text: "#E9EDFF",
  muted: "#929DBD",
  border: "#293456",
};

const languageData: Record<string, any> = {
  English: { flag: "🇬🇧", native: "English", code: "en" },
  Japanese: { flag: "🇯🇵", native: "日本語", code: "ja" },
  French: { flag: "🇫🇷", native: "Français", code: "fr" },
  Spanish: { flag: "🇪🇸", native: "Español", code: "es" },
  Korean: { flag: "🇰🇷", native: "한국어", code: "ko" },
  German: { flag: "🇩🇪", native: "Deutsch", code: "de" },
  Italian: { flag: "🇮🇹", native: "Italiano", code: "it" },
  Hindi: { flag: "🇮🇳", native: "हिन्दी", code: "hi" },
  Thai: { flag: "🇹🇭", native: "ไทย", code: "th" },
  Dutch: { flag: "🇳🇱", native: "Nederlands", code: "nl" },
};

const learningItems = [
  {
    title: "Vocabulary",
    subtitle: "Build your word power",
    action: "Explore words",
    icon: "book-outline",
    color: C.cyan,
    bg: "#15364A",
  },
  {
    title: "Grammar",
    subtitle: "Understand sentence rules",
    action: "Start learning",
    icon: "reader-outline",
    color: C.purple,
    bg: "#30244F",
  },
  {
    title: "Speaking",
    subtitle: "Practise communication",
    action: "Start practising",
    icon: "mic-outline",
    color: C.pink,
    bg: "#472644",
  },
  {
    title: "Listening",
    subtitle: "Train your listening skills",
    action: "Start listening",
    icon: "headset-outline",
    color: C.green,
    bg: "#1D403D",
  },
  {
    title: "Reading",
    subtitle: "Discover stories and texts",
    action: "Explore stories",
    icon: "library-outline",
    color: C.yellow,
    bg: "#453A2B",
  },
];

const weeklyActivity = [
  { day: "Mon", value: 0 },
  { day: "Tue", value: 0 },
  { day: "Wed", value: 0 },
  { day: "Thu", value: 0 },
  { day: "Fri", value: 0 },
  { day: "Sat", value: 0 },
  { day: "Sun", value: 0 },
];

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

  const userName = getParam(params.name, "Student");
  const userEmail = getParam(params.email, "No email available");
  const languageName = getParam(params.language, "English");
  const level = getParam(params.level, "Beginner");

  const language =
    languageData[languageName] || languageData.English;

  const [active, setActive] = useState("Dashboard");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [reminders, setReminders] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const menuGroups = [
    {
      heading: "LEARNING",
      items: [
        { label: "Dashboard", icon: "home-outline" },
        { label: "Vocabulary", icon: "book-outline" },
        { label: "Grammar", icon: "reader-outline" },
        { label: "Speaking", icon: "mic-outline" },
        { label: "Listening", icon: "headset-outline" },
        { label: "Reading", icon: "library-outline" },
      ],
    },
    {
      heading: "PERSONAL",
      items: [
        { label: "My Progress", icon: "stats-chart-outline" },
        { label: "Settings", icon: "settings-outline" },
      ],
    },
  ];

  const navigate = (page: string) => {
    setActive(page);
    setDrawerOpen(false);
  };

  // SIDEBAR
  const renderSidebar = () => (
    <View style={styles.sidebar}>
      <View style={styles.brand}>
        <View style={styles.brandLogo}>
          <Ionicons name="planet" size={25} color={C.cyan} />
        </View>
        <View>
          <Text style={styles.brandName}>Language</Text>
          <Text style={styles.brandGalaxy}>GALAXY</Text>
        </View>
      </View>

      <View style={styles.sideDivider} />

      {menuGroups.map((group) => (
        <View key={group.heading} style={styles.menuGroup}>
          <Text style={styles.menuHeading}>{group.heading}</Text>

          {group.items.map((item) => (
            <TouchableOpacity
              key={item.label}
              onPress={() => navigate(item.label)}
              style={[
                styles.menuItem,
                active === item.label && styles.menuActive,
              ]}
            >
              <Ionicons
                name={item.icon as any}
                size={19}
                color={
                  active === item.label ? C.cyan : C.muted
                }
              />
              <Text
                style={[
                  styles.menuText,
                  active === item.label && styles.menuTextActive,
                ]}
              >
                {item.label}
              </Text>
              {active === item.label && <View style={styles.menuDot} />}
            </TouchableOpacity>
          ))}
        </View>
      ))}

      <View style={styles.sidebarBottom}>
        <View style={styles.sidebarTip}>
          <Ionicons name="sparkles" size={20} color={C.yellow} />
          <Text style={styles.tipTitle}>Keep exploring!</Text>
          <Text style={styles.tipText}>
            A little practice every day makes a difference.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.sidebarProfile}
          onPress={() => navigate("Settings")}
        >
          <View style={styles.smallAvatar}>
            <Ionicons name="person" size={18} color={C.cyan} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.sidebarName}>{userName}</Text>
            <Text style={styles.sidebarCaption}>My account</Text>
          </View>
          <Ionicons
            name="settings-outline"
            size={17}
            color={C.muted}
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  // HEADER
  const renderHeader = () => (
    <View style={styles.header}>
      {!desktop && (
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setDrawerOpen(true)}
        >
          <Ionicons name="menu" size={25} color={C.white} />
        </TouchableOpacity>
      )}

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

  // MAIN HERO
  const renderHero = () => (
    <View style={styles.hero}>
      <View style={styles.heroContent}>
        <View style={styles.heroLabel}>
          <Ionicons name="planet-outline" size={13} color={C.cyan} />
          <Text style={styles.heroLabelText}>
            YOUR LEARNING JOURNEY
          </Text>
        </View>

        <Text style={styles.heroTitle}>
          Explore a new{"\n"}
          <Text style={{ color: C.cyan }}>language universe.</Text>
        </Text>

        <Text style={styles.heroDescription}>
          Small steps today, confident conversations tomorrow.
        </Text>

        <View style={styles.heroLanguage}>
          <Text style={styles.heroFlag}>{language.flag}</Text>
          <View>
            <Text style={styles.heroLanguageText}>
              Learning {languageName}
            </Text>
            <Text style={styles.heroLevel}>{level} level</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.heroButton}
          onPress={() => navigate("Vocabulary")}
        >
          <Text style={styles.heroButtonText}>Start learning</Text>
          <Ionicons name="arrow-forward" size={17} color={C.bg} />
        </TouchableOpacity>
      </View>

      <View style={styles.heroArtwork}>
        <View style={styles.orbitOuter}>
          <View style={styles.orbitInner}>
            <Ionicons name="planet" size={75} color={C.cyan} />
          </View>
        </View>
        <Text style={styles.starOne}>✦</Text>
        <Text style={styles.starTwo}>✧</Text>
        <View style={styles.pinkPlanet} />
      </View>
    </View>
  );

  // QUICK STATS - NO GRAPH HERE
  const renderStats = () => (
    <View style={styles.statsGrid}>
      {[
        {
          label: "Study time",
          value: "0 min",
          caption: "This week",
          icon: "time-outline",
          color: C.cyan,
          bg: "#15364A",
        },
        {
          label: "Words learned",
          value: "0",
          caption: "Keep growing",
          icon: "book-outline",
          color: C.purple,
          bg: "#30244F",
        },
        {
          label: "Study streak",
          value: "0 days",
          caption: "Start today",
          icon: "flame-outline",
          color: C.yellow,
          bg: "#453A2B",
        },
      ].map((item) => (
        <View key={item.label} style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: item.bg }]}>
            <Ionicons
              name={item.icon as any}
              size={21}
              color={item.color}
            />
          </View>
          <Text style={styles.statValue}>{item.value}</Text>
          <Text style={styles.statLabel}>{item.label}</Text>
          <Text style={styles.statCaption}>{item.caption}</Text>
        </View>
      ))}
    </View>
  );

  // LEARNING CARDS
  const renderLearning = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionTitle}>Learning universe</Text>
          <Text style={styles.sectionSubtitle}>
            Choose what you want to practise.
          </Text>
        </View>
        <Ionicons name="sparkles-outline" size={24} color={C.purple} />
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

            <Text style={styles.learningTitle}>{item.title}</Text>
            <Text style={styles.learningSubtitle}>
              {item.subtitle}
            </Text>

            <View style={styles.learningAction}>
              <Text style={[styles.learningActionText, { color: item.color }]}>
                {item.action}
              </Text>
              <Ionicons
                name="arrow-forward"
                size={16}
                color={item.color}
              />
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  // DASHBOARD - NO GRAPH
  const renderDashboard = () => (
    <ScrollView
      style={styles.scroll}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.page}
    >
      {renderHero()}
      {renderStats()}
      {renderLearning()}
    </ScrollView>
  );

  // PROGRESS GRAPH - ONLY HERE
  const renderProgressGraph = () => {
    const maxValue = 60;

    return (
      <View style={styles.progressCard}>
        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionTitle}>Weekly activity</Text>
            <Text style={styles.sectionSubtitle}>
              Your learning time throughout the week.
            </Text>
          </View>
          <View style={styles.weekBadge}>
            <Text style={styles.weekBadgeText}>THIS WEEK</Text>
          </View>
        </View>

        <View style={styles.graphSummary}>
          <View>
            <Text style={styles.graphTotal}>0 min</Text>
            <Text style={styles.graphCaption}>Total study time</Text>
          </View>
          <View style={styles.graphTrend}>
            <Ionicons name="trending-up" size={20} color={C.green} />
          </View>
        </View>

        <View style={styles.graphArea}>
          <View style={styles.graphYAxis}>
            <Text style={styles.axisText}>60</Text>
            <Text style={styles.axisText}>40</Text>
            <Text style={styles.axisText}>20</Text>
            <Text style={styles.axisText}>0</Text>
          </View>

          <View style={styles.graphBars}>
            {weeklyActivity.map((item, index) => (
              <View key={index} style={styles.graphColumn}>
                <View style={styles.graphBarTrack}>
                  <View
                    style={[
                      styles.graphBar,
                      {
                        height: `${(item.value / maxValue) * 100}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.graphDay}>{item.day}</Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.graphNote}>
          Your study activity will appear here as you complete lessons.
        </Text>
      </View>
    );
  };

  const renderProgress = () => (
    <ScrollView
      style={styles.scroll}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.page}
    >
      <Text style={styles.overline}>YOUR JOURNEY</Text>
      <Text style={styles.pageTitle}>My Progress</Text>
      <Text style={styles.pageSubtitle}>
        Every lesson brings you one step closer to your goal.
      </Text>

      <View style={styles.progressStats}>
        {[
          { label: "Study time", value: "0 min", icon: "time-outline", color: C.cyan },
          { label: "Words learned", value: "0", icon: "book-outline", color: C.purple },
          { label: "Study streak", value: "0 days", icon: "flame-outline", color: C.yellow },
        ].map((item) => (
          <View style={styles.progressStatCard} key={item.label}>
            <Ionicons name={item.icon as any} size={20} color={item.color} />
            <Text style={styles.progressStatValue}>{item.value}</Text>
            <Text style={styles.progressStatLabel}>{item.label}</Text>
          </View>
        ))}
      </View>

      {renderProgressGraph()}

      <View style={styles.progressCard}>
        <Text style={styles.sectionTitle}>Your learning skills</Text>
        <Text style={styles.sectionSubtitle}>
          Your progress in each learning area.
        </Text>

        {learningItems.map((item) => (
          <View style={styles.skillRow} key={item.title}>
            <View style={styles.skillHeader}>
              <View style={styles.skillNameGroup}>
                <Ionicons
                  name={item.icon as any}
                  size={17}
                  color={item.color}
                />
                <Text style={styles.skillName}>{item.title}</Text>
              </View>
              <Text style={styles.skillPercent}>0%</Text>
            </View>

            <View style={styles.skillTrack}>
              <View
                style={[
                  styles.skillFill,
                  { backgroundColor: item.color, width: "0%" },
                ]}
              />
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  // SETTINGS ROW
  const settingRow = (
    icon: string,
    title: string,
    subtitle: string,
    right: React.ReactNode
  ) => (
    <View style={styles.settingRow}>
      <View style={styles.settingIcon}>
        <Ionicons name={icon as any} size={19} color={C.cyan} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingSubtitle}>{subtitle}</Text>
      </View>
      {right}
    </View>
  );

  // SETTINGS
  const renderSettings = () => (
    <ScrollView
      style={styles.scroll}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.page}
    >
      <Text style={styles.overline}>PERSONAL SPACE</Text>
      <Text style={styles.pageTitle}>Settings</Text>
      <Text style={styles.pageSubtitle}>
        Manage your profile and preferences.
      </Text>

      <View style={styles.profileCard}>
        <Text style={styles.cardOverline}>MY PROFILE</Text>

        <View style={styles.profileDetails}>
          <View style={styles.profileAvatar}>
            <Ionicons name="person" size={30} color={C.cyan} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.profileName}>{userName}</Text>
            <Text style={styles.profileEmail}>{userEmail}</Text>
            <Text style={styles.profileTag}>✦ Language Galaxy learner</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.editProfileButton}>
          <Ionicons name="create-outline" size={17} color={C.cyan} />
          <Text style={styles.editProfileText}>Edit profile</Text>
          <Ionicons name="chevron-forward" size={17} color={C.muted} />
        </TouchableOpacity>
      </View>

      <View style={styles.settingsCard}>
        <Text style={styles.cardOverline}>LEARNING PREFERENCES</Text>

        {settingRow(
          "language-outline",
          "Learning language",
          `${language.flag} ${languageName}`,
          <Ionicons name="chevron-forward" size={18} color={C.muted} />
        )}

        <View style={styles.divider} />

        {settingRow(
          "school-outline",
          "Learning level",
          level,
          <Ionicons name="chevron-forward" size={18} color={C.muted} />
        )}
      </View>

      <View style={styles.settingsCard}>
        <Text style={styles.cardOverline}>APP PREFERENCES</Text>

        {settingRow(
          "notifications-outline",
          "Notifications",
          "Learning updates",
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: "#394467", true: C.purple }}
            thumbColor={C.white}
          />
        )}

        <View style={styles.divider} />

        {settingRow(
          "alarm-outline",
          "Study reminders",
          "Daily learning reminders",
          <Switch
            value={reminders}
            onValueChange={setReminders}
            trackColor={{ false: "#394467", true: C.purple }}
            thumbColor={C.white}
          />
        )}

        <View style={styles.divider} />

        {settingRow(
          "moon-outline",
          "Dark appearance",
          "Galaxy dark theme",
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: "#394467", true: C.purple }}
            thumbColor={C.white}
          />
        )}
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

      <Text style={styles.footer}>
        LANGUAGE GALAXY · YOUR UNIVERSE OF LANGUAGES
      </Text>
    </ScrollView>
  );

  // OTHER MODULES
  const renderModule = () => {
    if (active === "Vocabulary") {
      return (
        <VocabularyScreen
          languageCode={language.code}
          languageName={languageName}
        />
      );
    }

    const item = learningItems.find((x) => x.title === active);

    return (
      <View style={styles.modulePlaceholder}>
        <View
          style={[
            styles.moduleIcon,
            { backgroundColor: (item?.color || C.cyan) + "20" },
          ]}
        >
          <Ionicons
            name={(item?.icon || "planet") as any}
            size={38}
            color={item?.color || C.cyan}
          />
        </View>
        <Text style={styles.pageTitle}>{active}</Text>
        <Text style={styles.pageSubtitle}>
          {item?.subtitle || "Explore your learning journey."}
        </Text>

        <View style={styles.comingSoon}>
          <Ionicons name="sparkles" size={26} color={C.yellow} />
          <Text style={styles.comingSoonTitle}>Coming soon</Text>
          <Text style={styles.comingSoonText}>
            This learning experience is being prepared.
          </Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigate("Dashboard")}
          >
            <Text style={styles.backButtonText}>
              Back to dashboard
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderContent = () => {
    if (active === "Dashboard") return renderDashboard();
    if (active === "My Progress") return renderProgress();
    if (active === "Settings") return renderSettings();
    return renderModule();
  };

  // MOBILE NAVIGATION
  const renderMobileNav = () => (
    <View style={styles.mobileNav}>
      {[
        { label: "Dashboard", icon: "home-outline" },
        { label: "Vocabulary", icon: "book-outline" },
        { label: "My Progress", icon: "stats-chart-outline" },
        { label: "Settings", icon: "settings-outline" },
      ].map((item) => (
        <TouchableOpacity
          key={item.label}
          style={styles.mobileNavItem}
          onPress={() => navigate(item.label)}
        >
          <Ionicons
            name={item.icon as any}
            size={21}
            color={active === item.label ? C.cyan : C.muted}
          />
          <Text
            style={[
              styles.mobileNavText,
              active === item.label && styles.mobileNavActive,
            ]}
          >
            {item.label === "My Progress" ? "Progress" : item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.app}>
        {desktop && renderSidebar()}

        {!desktop && drawerOpen && (
          <>
            <TouchableOpacity
              style={styles.drawerBackdrop}
              activeOpacity={1}
              onPress={() => setDrawerOpen(false)}
            />

            <View style={styles.mobileDrawer}>
              <View style={styles.drawerTop}>
                <Text style={styles.brandName}>Language Galaxy</Text>
                <TouchableOpacity onPress={() => setDrawerOpen(false)}>
                  <Ionicons name="close" size={24} color={C.white} />
                </TouchableOpacity>
              </View>

              {menuGroups.map((group) => (
                <View key={group.heading} style={styles.menuGroup}>
                  <Text style={styles.menuHeading}>{group.heading}</Text>
                  {group.items.map((item) => (
                    <TouchableOpacity
                      key={item.label}
                      style={[
                        styles.menuItem,
                        active === item.label && styles.menuActive,
                      ]}
                      onPress={() => navigate(item.label)}
                    >
                      <Ionicons
                        name={item.icon as any}
                        size={19}
                        color={active === item.label ? C.cyan : C.muted}
                      />
                      <Text
                        style={[
                          styles.menuText,
                          active === item.label && styles.menuTextActive,
                        ]}
                      >
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              ))}
            </View>
          </>
        )}

        <View style={styles.main}>
          {renderHeader()}
          <View style={styles.content}>{renderContent()}</View>
          {!desktop && renderMobileNav()}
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
    backgroundColor: C.bg,
  },
  sidebar: {
    width: 235,
    backgroundColor: C.sidebar,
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
  brandLogo: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#1B3150",
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: {
    color: C.white,
    fontSize: 15,
    fontWeight: "900",
  },
  brandGalaxy: {
    color: C.cyan,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 2,
    marginTop: 3,
  },
  sideDivider: {
    height: 1,
    backgroundColor: C.border,
    marginBottom: 25,
  },
  menuGroup: {
    marginBottom: 25,
  },
  menuHeading: {
    color: "#71809F",
    fontSize: 9,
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
  menuActive: {
    backgroundColor: "#1A2B49",
  },
  menuText: {
    color: C.muted,
    fontSize: 11,
    fontWeight: "600",
    flex: 1,
  },
  menuTextActive: {
    color: C.cyan,
    fontWeight: "800",
  },
  menuDot: {
    width: 5,
    height: 5,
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
    backgroundColor: "#1B3550",
    alignItems: "center",
    justifyContent: "center",
  },
  sidebarName: {
    color: C.white,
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
  },
  header: {
    height: 76,
    paddingHorizontal: 28,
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
  headerTitle: {
    color: C.white,
    fontSize: 16,
    fontWeight: "900",
  },
  headerSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
  },
  notificationDot: {
    position: "absolute",
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: C.pink,
    top: 8,
    right: 9,
  },
  content: {
    flex: 1,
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
    paddingHorizontal: 28,
    paddingTop: 26,
    paddingBottom: 45,
  },
  hero: {
    width: "100%",
    minHeight: 270,
    borderRadius: 23,
    backgroundColor: "#14213E",
    borderWidth: 1,
    borderColor: "#31476B",
    padding: 27,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
  },
  heroContent: {
    flex: 1,
    zIndex: 2,
  },
  heroLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    alignSelf: "flex-start",
    backgroundColor: "#1B3550",
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  heroLabelText: {
    color: C.cyan,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
  },
  heroTitle: {
    color: C.white,
    fontSize: 30,
    fontWeight: "900",
    lineHeight: 39,
    marginTop: 17,
  },
  heroDescription: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 9,
  },
  heroLanguage: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 17,
  },
  heroFlag: {
    fontSize: 27,
  },
  heroLanguageText: {
    color: C.white,
    fontSize: 12,
    fontWeight: "800",
  },
  heroLevel: {
    color: C.muted,
    fontSize: 9,
    marginTop: 3,
  },
  heroButton: {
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
  },
  orbitOuter: {
    width: 150,
    height: 150,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "#52618D",
    alignItems: "center",
    justifyContent: "center",
  },
  orbitInner: {
    width: 110,
    height: 110,
    borderRadius: 100,
    backgroundColor: "#20385A",
    alignItems: "center",
    justifyContent: "center",
  },
  starOne: {
    position: "absolute",
    top: 10,
    right: 15,
    color: C.yellow,
    fontSize: 24,
  },
  starTwo: {
    position: "absolute",
    bottom: 18,
    left: 8,
    color: C.cyan,
    fontSize: 23,
  },
  pinkPlanet: {
    position: "absolute",
    right: 2,
    bottom: 42,
    width: 15,
    height: 15,
    borderRadius: 10,
    backgroundColor: C.pink,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 13,
    marginTop: 19,
  },
  statCard: {
    flex: 1,
    minWidth: 145,
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 15,
    minHeight: 130,
  },
  statIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  statValue: {
    color: C.white,
    fontSize: 19,
    fontWeight: "900",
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
  section: {
    marginTop: 27,
  },
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 15,
  },
  sectionTitle: {
    color: C.white,
    fontSize: 16,
    fontWeight: "900",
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
  learningAction: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "auto",
    paddingTop: 16,
  },
  learningActionText: {
    fontSize: 9,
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
  progressStatCard: {
    flex: 1,
    minWidth: 145,
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 15,
    padding: 16,
  },
  progressStatValue: {
    color: C.white,
    fontSize: 19,
    fontWeight: "900",
    marginTop: 12,
  },
  progressStatLabel: {
    color: C.muted,
    fontSize: 9,
    marginTop: 5,
  },
  progressCard: {
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 17,
    padding: 19,
    marginTop: 20,
  },
  weekBadge: {
    backgroundColor: "#1B2B49",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },
  weekBadgeText: {
    color: C.cyan,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
  },
  graphSummary: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  graphTotal: {
    color: C.white,
    fontSize: 26,
    fontWeight: "900",
  },
  graphCaption: {
    color: C.muted,
    fontSize: 9,
    marginTop: 4,
  },
  graphTrend: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#173A38",
    alignItems: "center",
    justifyContent: "center",
  },
  graphArea: {
    flexDirection: "row",
    height: 160,
    marginTop: 20,
  },
  graphYAxis: {
    justifyContent: "space-between",
    paddingBottom: 22,
    paddingRight: 12,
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
  graphBarTrack: {
    width: 20,
    height: 125,
    justifyContent: "flex-end",
  },
  graphBar: {
    width: "100%",
    minHeight: 3,
    backgroundColor: C.purple,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  graphDay: {
    color: C.muted,
    fontSize: 9,
    marginTop: 9,
    marginBottom: 7,
  },
  graphNote: {
    color: C.muted,
    fontSize: 9,
    marginTop: 12,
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
    gap: 14,
    paddingVertical: 12,
  },
  profileAvatar: {
    width: 62,
    height: 62,
    borderRadius: 20,
    backgroundColor: "#203B59",
    borderWidth: 1,
    borderColor: C.cyan,
    alignItems: "center",
    justifyContent: "center",
  },
  profileName: {
    color: C.white,
    fontSize: 16,
    fontWeight: "900",
  },
  profileEmail: {
    color: C.muted,
    fontSize: 10,
    marginTop: 5,
  },
  profileTag: {
    color: C.cyan,
    fontSize: 9,
    marginTop: 7,
  },
  editProfileButton: {
    flexDirection: "row",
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
    borderColor: C.border,
    borderRadius: 16,
    padding: 17,
    marginTop: 16,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    paddingVertical: 12,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#1B2C4B",
    alignItems: "center",
    justifyContent: "center",
  },
  settingTitle: {
    color: C.text,
    fontSize: 11,
    fontWeight: "800",
  },
  settingSubtitle: {
    color: C.muted,
    fontSize: 9,
    marginTop: 4,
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
  modulePlaceholder: {
    flex: 1,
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
