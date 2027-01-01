
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  useWindowDimensions,
  StatusBar,
  Switch,
} from "react-native";

import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import AlphabetScreen from "../../features/alphabet/components/AlphabetScreen";
import VocabularyScreen from "../../features/vocabulary/components/VocabularyScreen";
import GrammarScreen from "../../features/grammar/GrammarScreen";
import SpeakingScreen from "../../features/speaking/SpeakingScreen";
import ListeningScreen from "../../features/listening/ListeningScreen";
import ReadingScreen from "../../features/reading/ReadingScreen";

// --------------------------------------------------
// THEME
// --------------------------------------------------

const C = {
  bg: "#080B20",
  sidebar: "#0D1230",
  panel: "#111831",
  card: "#151E3D",
  purple: "#9272FF",
  cyan: "#55DDF5",
  pink: "#F18CCB",
  green: "#5ED6AD",
  yellow: "#FFD27A",
  white: "#FFFFFF",
  text: "#AEB8D6",
  muted: "#7885AA",
  border: "#293456",
};

// --------------------------------------------------
// SIDEBAR MENU
// --------------------------------------------------

const menuGroups = [
  {
    title: "LEARN",
    items: [
      { name: "Dashboard", icon: "grid-outline" },
      { name: "Alphabet & Sounds", icon: "text-outline" },
      { name: "Vocabulary", icon: "book-outline" },
      { name: "Grammar", icon: "create-outline" },
      { name: "Speaking", icon: "mic-outline" },
      { name: "Listening", icon: "headset-outline" },
      { name: "Reading", icon: "library-outline" },
    ],
  },
  {
    title: "YOUR JOURNEY",
    items: [
      { name: "Progress", icon: "stats-chart-outline" },
      { name: "Settings", icon: "settings-outline" },
    ],
  },
];

// --------------------------------------------------
// DASHBOARD DATA
// --------------------------------------------------

const weekData = [
  { day: "Mon", value: 35 },
  { day: "Tue", value: 65 },
  { day: "Wed", value: 45 },
  { day: "Thu", value: 85 },
  { day: "Fri", value: 55 },
  { day: "Sat", value: 95 },
  { day: "Sun", value: 40 },
];

const learningItems = [
  {
    title: "Alphabet & Sounds",
    subtitle: "Learn letters, characters and pronunciation",
    icon: "text-outline",
    color: C.purple,
  },
  {
    title: "Vocabulary",
    subtitle: "Build your word power",
    icon: "book-outline",
    color: C.cyan,
  },
  {
    title: "Grammar",
    subtitle: "Understand sentence structure",
    icon: "create-outline",
    color: C.pink,
  },
  {
    title: "Speaking",
    subtitle: "Improve your communication",
    icon: "mic-outline",
    color: C.green,
  },
  {
    title: "Listening",
    subtitle: "Train your listening skills",
    icon: "headset-outline",
    color: C.yellow,
  },
];

// --------------------------------------------------
// LANGUAGE CODES
// --------------------------------------------------

const languageCodeMap: Record<string, string> = {
  English: "en",
  Spanish: "es",
  French: "fr",
  Japanese: "ja",
  German: "de",
  Korean: "ko",
  Italian: "it",
  Hindi: "hi",
  Thai: "th",
  Dutch: "nl",
};

// --------------------------------------------------
// PARAMETER HELPER
// --------------------------------------------------

function getParam(
  value: string | string[] | undefined,
  fallback: string
) {
  if (Array.isArray(value)) return value[0] || fallback;
  return value || fallback;
}

// --------------------------------------------------
// SIDEBAR COMPONENT
// --------------------------------------------------

function Sidebar({
  active,
  onSelect,
  collapsed,
  onClose,
}: {
  active: string;
  onSelect: (name: string) => void;
  collapsed?: boolean;
  onClose?: () => void;
}) {
  return (
    <View style={[styles.sidebar, collapsed && styles.mobileSidebar]}>
      <View style={styles.brandRow}>
        <View style={styles.brandIcon}>
          <Text style={styles.brandEmoji}>👽</Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.brandName}>Language Galaxy</Text>
          <Text style={styles.brandCaption}>
            YOUR LEARNING UNIVERSE
          </Text>
        </View>

        {collapsed && (
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={C.white} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {menuGroups.map((group) => (
          <View key={group.title} style={styles.menuGroup}>
            <Text style={styles.menuHeading}>{group.title}</Text>

            {group.items.map((item) => {
              const selected = active === item.name;

              return (
                <TouchableOpacity
                  key={item.name}
                  onPress={() => onSelect(item.name)}
                  style={[
                    styles.menuItem,
                    selected && styles.menuItemActive,
                  ]}
                >
                  <Ionicons
                    name={item.icon as any}
                    size={19}
                    color={selected ? C.cyan : C.text}
                  />

                  <Text
                    style={[
                      styles.menuText,
                      selected && styles.menuTextActive,
                    ]}
                  >
                    {item.name}
                  </Text>

                  {selected && <View style={styles.activeDot} />}
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </ScrollView>

      <View style={styles.sidebarBottom}>
        <Text style={styles.sidebarBottomTitle}>
          Keep exploring ✨
        </Text>
        <Text style={styles.sidebarBottomText}>
          Every new word takes you somewhere.
        </Text>
      </View>
    </View>
  );
}

// --------------------------------------------------
// SECTION TITLE
// --------------------------------------------------

function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionHeading}>{title}</Text>
      <Text style={styles.sectionSubtitle}>{subtitle}</Text>
    </View>
  );
}

// --------------------------------------------------
// ACTIVITY GRAPH
// --------------------------------------------------

function ActivityGraph() {
  return (
    <View style={styles.panel}>
      <View style={styles.panelHeader}>
        <View>
          <Text style={styles.panelTitle}>Learning activity</Text>
          <Text style={styles.panelSubtitle}>
            Your activity this week
          </Text>
        </View>

        <View style={styles.weekBadge}>
          <Text style={styles.weekBadgeText}>THIS WEEK</Text>
        </View>
      </View>

      <View style={styles.graph}>
        {weekData.map((item) => (
          <View key={item.day} style={styles.graphColumn}>
            <View style={styles.barArea}>
              <View
                style={[
                  styles.graphBar,
                  {
                    height: `${item.value}%`,
                    backgroundColor:
                      item.day === "Sat" ? C.cyan : C.purple,
                  },
                ]}
              />
            </View>

            <Text style={styles.graphDay}>{item.day}</Text>
          </View>
        ))}
      </View>

      <View style={styles.graphFooter}>
        <View style={styles.graphLegend}>
          <View style={styles.legendDot} />
          <Text style={styles.graphFooterText}>
            Learning activity
          </Text>
        </View>

        <Text style={styles.graphFooterText}>
          Demo activity data
        </Text>
      </View>
    </View>
  );
}

// --------------------------------------------------
// SKILL PROGRESS
// --------------------------------------------------

function SkillProgress() {
  const skills = [
    { name: "Vocabulary", value: 65, color: C.cyan },
    { name: "Grammar", value: 40, color: C.pink },
    { name: "Speaking", value: 30, color: C.green },
    { name: "Listening", value: 55, color: C.yellow },
  ];

  return (
    <View style={styles.panel}>
      <Text style={styles.panelTitle}>Your skills</Text>
      <Text style={styles.panelSubtitle}>
        Keep growing every day
      </Text>

      {skills.map((skill) => (
        <View key={skill.name} style={styles.skillRow}>
          <View style={styles.skillInfo}>
            <Text style={styles.skillName}>{skill.name}</Text>
            <Text style={styles.skillValue}>{skill.value}%</Text>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${skill.value}%`,
                  backgroundColor: skill.color,
                },
              ]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

// --------------------------------------------------
// LEARNING CARD
// --------------------------------------------------

function LearningCard({
  item,
  onPress,
}: {
  item: (typeof learningItems)[number];
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.learningCard}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View
        style={[
          styles.learningIcon,
          { backgroundColor: `${item.color}20` },
        ]}
      >
        <Ionicons
          name={item.icon as any}
          size={24}
          color={item.color}
        />
      </View>

      <Text style={styles.learningTitle}>{item.title}</Text>
      <Text style={styles.learningSubtitle}>{item.subtitle}</Text>

      <View style={styles.learningBottom}>
        <Text style={styles.openText}>Explore</Text>
        <Ionicons name="arrow-forward" size={17} color={C.cyan} />
      </View>
    </TouchableOpacity>
  );
}

// ==================================================
// MAIN DASHBOARD
// ==================================================

export default function Univ_Dashboard() {
  const { width } = useWindowDimensions();
  const params = useLocalSearchParams();

  const isDesktop = width >= 1000;
  const isTablet = width >= 650 && width < 1000;

  const [active, setActive] = useState("Dashboard");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [reminders, setReminders] = useState(true);

  const language = getParam(params.language, "English");
  const level = getParam(params.level, "Beginner");
  const name = getParam(params.name, "Language Learner");
  const email = getParam(params.email, "Add your email");

  const goals = useMemo(() => {
    try {
      const value = getParam(params.goals, "[]");
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [params.goals]);

  const languageCode = languageCodeMap[language] || "en";

  // ------------------------------------------------
  // MENU NAVIGATION
  // ------------------------------------------------

  const selectMenu = (item: string) => {
    setActive(item);
    setDrawerOpen(false);
  };

  // ------------------------------------------------
  // DASHBOARD HOME
  // ------------------------------------------------

  const renderDashboard = () => (
    <>
      <View style={styles.hero}>
        <View style={styles.heroTextArea}>
          <Text style={styles.heroEyebrow}>
            YOUR LEARNING JOURNEY
          </Text>

          <Text style={styles.heroTitle}>
            Hello, {name.split(" ")[0]}! 👋
          </Text>

          <Text style={styles.heroDescription}>
            Ready to explore something new today?
          </Text>

          <View style={styles.heroTags}>
            <View style={styles.heroTag}>
              <Ionicons
                name="globe-outline"
                size={14}
                color={C.cyan}
              />
              <Text style={styles.heroTagText}>{language}</Text>
            </View>

            <View style={styles.heroTag}>
              <Ionicons
                name="school-outline"
                size={14}
                color={C.pink}
              />
              <Text style={styles.heroTagText}>{level}</Text>
            </View>
          </View>
        </View>

        <View style={styles.heroPlanet}>
          <Text style={styles.heroAlien}>👽</Text>
          <View style={styles.heroOrbit} />
          <Text style={styles.heroStarOne}>✦</Text>
          <Text style={styles.heroStarTwo}>✧</Text>
        </View>
      </View>

      {/* STATISTICS */}

      <View style={styles.statsGrid}>
        {[
          {
            title: "Day streak",
            value: "0",
            icon: "flame-outline",
            color: C.pink,
          },
          {
            title: "Words learned",
            value: "0",
            icon: "book-outline",
            color: C.cyan,
          },
          {
            title: "Study time",
            value: "0h",
            icon: "time-outline",
            color: C.yellow,
          },
        ].map((item) => (
          <View key={item.title} style={styles.statCard}>
            <View
              style={[
                styles.statIcon,
                { backgroundColor: `${item.color}20` },
              ]}
            >
              <Ionicons
                name={item.icon as any}
                size={20}
                color={item.color}
              />
            </View>

            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statTitle}>{item.title}</Text>
          </View>
        ))}
      </View>

      {/* LEARNING MODULES */}

      <SectionTitle
        title="Explore your universe"
        subtitle="Choose a skill and start learning."
      />

      <View style={styles.learningGrid}>
        {learningItems.map((item) => (
          <LearningCard
            key={item.title}
            item={item}
            onPress={() => selectMenu(item.title)}
          />
        ))}
      </View>

      {/* DASHBOARD GRAPHS */}

      <View style={styles.twoColumn}>
        <View style={{ flex: 1.2, minWidth: 280 }}>
          <ActivityGraph />
        </View>

        <View style={{ flex: 1, minWidth: 260 }}>
          <SkillProgress />
        </View>
      </View>

      {/* GOALS */}

      <View style={styles.goalPanel}>
        <View style={styles.goalIcon}>
          <Ionicons
            name="rocket-outline"
            size={23}
            color={C.purple}
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.panelTitle}>Your learning goals</Text>
          <Text style={styles.panelSubtitle}>
            {goals.length
              ? goals.join(" • ")
              : "Keep exploring and discover your goals."}
          </Text>
        </View>
      </View>
    </>
  );

  // ------------------------------------------------
  // PROGRESS PAGE
  // ------------------------------------------------

  const renderProgress = () => (
    <>
      <SectionTitle
        title="Your progress"
        subtitle="See how your language journey is developing."
      />

      <View style={styles.statsGrid}>
        {[
          { value: "0", title: "Words learned" },
          { value: "0", title: "Lessons completed" },
          { value: "0h", title: "Time spent" },
        ].map((item) => (
          <View key={item.title} style={styles.statCard}>
            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statTitle}>{item.title}</Text>
          </View>
        ))}
      </View>

      <ActivityGraph />

      <View style={{ height: 18 }} />

      <SkillProgress />
    </>
  );

  // ------------------------------------------------
  // SETTINGS PAGE
  // ------------------------------------------------

  const renderSettings = () => (
    <>
      <SectionTitle
        title="Settings"
        subtitle="Manage your profile and preferences."
      />

      {/* PROFILE */}

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Your profile</Text>

        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {name.charAt(0).toUpperCase()}
            </Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.profileName}>{name}</Text>
            <Text style={styles.profileEmail}>{email}</Text>
          </View>

          <Ionicons
            name="person-circle-outline"
            size={25}
            color={C.cyan}
          />
        </View>

        <View style={styles.profileDivider} />

        <View style={styles.profileDetail}>
          <Text style={styles.detailLabel}>Learning language</Text>
          <Text style={styles.detailValue}>{language}</Text>
        </View>

        <View style={styles.profileDetail}>
          <Text style={styles.detailLabel}>Current level</Text>
          <Text style={styles.detailValue}>{level}</Text>
        </View>
      </View>

      {/* PREFERENCES */}

      <View style={[styles.panel, { marginTop: 16 }]}>
        <Text style={styles.panelTitle}>Preferences</Text>

        <View style={styles.settingRow}>
          <View style={styles.settingIcon}>
            <Ionicons
              name="notifications-outline"
              size={20}
              color={C.cyan}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.settingTitle}>Notifications</Text>
            <Text style={styles.settingSubtitle}>
              Receive learning updates
            </Text>
          </View>

          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: C.border, true: C.purple }}
            thumbColor={C.white}
          />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingIcon}>
            <Ionicons
              name="alarm-outline"
              size={20}
              color={C.pink}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.settingTitle}>Daily reminders</Text>
            <Text style={styles.settingSubtitle}>
              Remember your daily practice
            </Text>
          </View>

          <Switch
            value={reminders}
            onValueChange={setReminders}
            trackColor={{ false: C.border, true: C.purple }}
            thumbColor={C.white}
          />
        </View>
      </View>

      {/* LOGOUT */}

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => router.replace("/Login" as any)}
      >
        <Ionicons
          name="log-out-outline"
          size={19}
          color={C.pink}
        />
        <Text style={styles.logoutText}>Log out</Text>
      </TouchableOpacity>
    </>
  );

  // ------------------------------------------------
  // COMING SOON PAGE
  // ------------------------------------------------

  const renderComingSoon = (title: string) => (
    <View style={styles.comingSoon}>
      <Ionicons
        name="planet-outline"
        size={48}
        color={C.purple}
      />

      <Text style={styles.comingSoonTitle}>{title}</Text>

      <Text style={styles.comingSoonText}>
        This learning section is coming soon.
      </Text>

      <TouchableOpacity
        style={styles.backDashboard}
        onPress={() => setActive("Dashboard")}
      >
        <Text style={styles.backDashboardText}>
          Back to dashboard
        </Text>
      </TouchableOpacity>
    </View>
  );

  // ------------------------------------------------
  // CONTENT ROUTING
  // ------------------------------------------------

  const renderContent = () => {
    switch (active) {
      case "Dashboard":
        return renderDashboard();

      case "Progress":
        return renderProgress();

      case "Settings":
        return renderSettings();

      case "Vocabulary":
        return (
          <VocabularyScreen
            languageCode={languageCode}
            languageName={language}
          />
        );

      case "Alphabet & Sounds":
        return (
          <AlphabetScreen
            languageCode={languageCode}
          />
        );

      case "Grammar":
        return <GrammarScreen languageName={language} />;

      case "Speaking":
        return <SpeakingScreen languageName={language} />;

      case "Listening":
        return <ListeningScreen languageName={language} />;

      case "Reading":
        return <ReadingScreen languageName={language} />;

      default:
        return renderDashboard();
    }
  };

  // ==================================================
  // MAIN UI
  // ==================================================

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={C.bg}
      />

      <View style={styles.app}>
        {/* DESKTOP SIDEBAR */}

        {isDesktop && (
          <Sidebar
            active={active}
            onSelect={selectMenu}
          />
        )}

        <View style={styles.main}>
          {/* MOBILE HEADER */}

          {!isDesktop && (
            <View style={styles.mobileHeader}>
              <TouchableOpacity
                onPress={() => setDrawerOpen(true)}
                style={styles.headerIcon}
              >
                <Ionicons
                  name="menu"
                  size={25}
                  color={C.white}
                />
              </TouchableOpacity>

              <View style={styles.mobileBrand}>
                <Text style={styles.mobileBrandEmoji}>👽</Text>
                <Text style={styles.mobileBrandText}>
                  Language Galaxy
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => selectMenu("Settings")}
                style={styles.headerIcon}
              >
                <Ionicons
                  name="person-circle-outline"
                  size={25}
                  color={C.cyan}
                />
              </TouchableOpacity>
            </View>
          )}

          {/* MAIN CONTENT */}

          <ScrollView
            style={styles.content}
            contentContainerStyle={[
              styles.contentContainer,
              {
                paddingHorizontal: isDesktop
                  ? 34
                  : isTablet
                  ? 25
                  : 17,
              },
            ]}
            showsVerticalScrollIndicator={false}
          >
            {/* TOP BAR */}

            <View style={styles.topbar}>
              <View>
                <Text style={styles.topbarTitle}>
                  {active}
                </Text>

                <Text style={styles.topbarSubtitle}>
                  Welcome to your learning universe.
                </Text>
              </View>

              <TouchableOpacity
                style={styles.topProfile}
                onPress={() => selectMenu("Settings")}
              >
                <View style={styles.smallAvatar}>
                  <Text style={styles.smallAvatarText}>
                    {name.charAt(0).toUpperCase()}
                  </Text>
                </View>

                {isDesktop && (
                  <View>
                    <Text style={styles.topProfileName}>
                      {name}
                    </Text>
                    <Text style={styles.topProfileEmail}>
                      {email}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>

            {/* SELECTED SCREEN */}

            {renderContent()}

            {/* FOOTER */}

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                LANGUAGE GALAXY • YOUR UNIVERSE OF LANGUAGES ✨
              </Text>
            </View>
          </ScrollView>
        </View>

        {/* MOBILE DRAWER */}

        {drawerOpen && !isDesktop && (
          <View style={styles.drawerOverlay}>
            <TouchableOpacity
              style={styles.drawerBackdrop}
              onPress={() => setDrawerOpen(false)}
            />

            <Sidebar
              active={active}
              onSelect={selectMenu}
              collapsed
              onClose={() => setDrawerOpen(false)}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

// ==================================================
// STYLES
// ==================================================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: C.bg,
  },
  app: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: C.bg,
  },
  sidebar: {
    width: 245,
    backgroundColor: C.sidebar,
    borderRightWidth: 1,
    borderRightColor: C.border,
    paddingHorizontal: 17,
    paddingTop: 25,
    paddingBottom: 18,
  },
  mobileSidebar: {
    width: 280,
    height: "100%",
    paddingTop: 25,
    zIndex: 10,
    elevation: 10,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 38,
    gap: 10,
  },
  brandIcon: {
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: "#27204F",
    alignItems: "center",
    justifyContent: "center",
  },
  brandEmoji: {
    fontSize: 25,
  },
  brandName: {
    color: C.white,
    fontWeight: "800",
    fontSize: 15,
  },
  brandCaption: {
    color: C.muted,
    fontSize: 8,
    letterSpacing: 1.2,
    marginTop: 4,
  },
  menuGroup: {
    marginBottom: 28,
  },
  menuHeading: {
    color: C.muted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: 12,
    marginLeft: 9,
  },
  menuItem: {
    height: 45,
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    marginBottom: 5,
    gap: 12,
  },
  menuItemActive: {
    backgroundColor: "#20274A",
    borderWidth: 1,
    borderColor: "#353C6A",
  },
  menuText: {
    color: C.text,
    fontSize: 13,
    fontWeight: "600",
    flex: 1,
  },
  menuTextActive: {
    color: C.cyan,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: C.cyan,
  },
  sidebarBottom: {
    backgroundColor: "#171D3D",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: C.border,
  },
  sidebarBottomTitle: {
    color: C.white,
    fontSize: 12,
    fontWeight: "700",
  },
  sidebarBottomText: {
    color: C.muted,
    fontSize: 10,
    marginTop: 6,
    lineHeight: 16,
  },
  main: {
    flex: 1,
    minWidth: 0,
  },
  mobileHeader: {
    height: 65,
    backgroundColor: C.sidebar,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  headerIcon: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },
  mobileBrand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  mobileBrandEmoji: {
    fontSize: 22,
  },
  mobileBrandText: {
    color: C.white,
    fontWeight: "800",
    fontSize: 14,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingTop: 25,
    paddingBottom: 35,
    maxWidth: 1450,
    width: "100%",
    alignSelf: "center",
  },
  topbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 27,
  },
  topbarTitle: {
    color: C.white,
    fontSize: 25,
    fontWeight: "800",
  },
  topbarSubtitle: {
    color: C.muted,
    fontSize: 12,
    marginTop: 5,
  },
  topProfile: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  smallAvatar: {
    width: 39,
    height: 39,
    borderRadius: 14,
    backgroundColor: "#30265E",
    borderWidth: 1,
    borderColor: C.purple,
    alignItems: "center",
    justifyContent: "center",
  },
  smallAvatarText: {
    color: C.white,
    fontWeight: "800",
    fontSize: 16,
  },
  topProfileName: {
    color: C.white,
    fontWeight: "700",
    fontSize: 12,
  },
  topProfileEmail: {
    color: C.muted,
    fontSize: 10,
    marginTop: 3,
  },
  hero: {
    minHeight: 205,
    backgroundColor: "#151D43",
    borderRadius: 22,
    padding: 24,
    overflow: "hidden",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#34366B",
    marginBottom: 20,
  },
  heroTextArea: {
    flex: 1,
    zIndex: 2,
  },
  heroEyebrow: {
    color: C.cyan,
    fontSize: 10,
    letterSpacing: 1.7,
    fontWeight: "800",
    marginBottom: 12,
  },
  heroTitle: {
    color: C.white,
    fontSize: 29,
    fontWeight: "900",
  },
  heroDescription: {
    color: C.text,
    fontSize: 13,
    marginTop: 9,
  },
  heroTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 19,
  },
  heroTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#252C53",
    paddingVertical: 8,
    paddingHorizontal: 11,
    borderRadius: 9,
  },
  heroTagText: {
    color: C.white,
    fontSize: 11,
    fontWeight: "600",
  },
  heroPlanet: {
    width: 155,
    height: 155,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  heroAlien: {
    fontSize: 76,
    zIndex: 2,
  },
  heroOrbit: {
    position: "absolute",
    width: 145,
    height: 65,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: C.cyan,
    transform: [{ rotate: "-25deg" }],
  },
  heroStarOne: {
    position: "absolute",
    right: 5,
    top: 5,
    color: C.yellow,
    fontSize: 20,
  },
  heroStarTwo: {
    position: "absolute",
    left: 5,
    bottom: 10,
    color: C.pink,
    fontSize: 20,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    minWidth: 100,
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 15,
  },
  statIcon: {
    width: 35,
    height: 35,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  statValue: {
    color: C.white,
    fontSize: 24,
    fontWeight: "900",
  },
  statTitle: {
    color: C.muted,
    fontSize: 11,
    marginTop: 5,
  },
  sectionTitle: {
    marginBottom: 15,
    marginTop: 4,
  },
  sectionHeading: {
    color: C.white,
    fontSize: 20,
    fontWeight: "800",
  },
  sectionSubtitle: {
    color: C.muted,
    fontSize: 12,
    marginTop: 5,
  },
  learningGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 13,
    marginBottom: 25,
  },
  learningCard: {
    flexGrow: 1,
    flexBasis: 190,
    minWidth: 145,
    backgroundColor: C.panel,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: C.border,
  },
  learningIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  learningTitle: {
    color: C.white,
    fontSize: 15,
    fontWeight: "800",
  },
  learningSubtitle: {
    color: C.muted,
    fontSize: 11,
    marginTop: 6,
    lineHeight: 16,
  },
  learningBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 19,
  },
  openText: {
    color: C.cyan,
    fontSize: 11,
    fontWeight: "700",
  },
  twoColumn: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 15,
    marginBottom: 17,
  },
  panel: {
    flex: 1,
    minWidth: 0,
    backgroundColor: C.panel,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    padding: 19,
  },
  panelHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  panelTitle: {
    color: C.white,
    fontSize: 15,
    fontWeight: "800",
  },
  panelSubtitle: {
    color: C.muted,
    fontSize: 11,
    marginTop: 5,
    lineHeight: 17,
  },
  weekBadge: {
    backgroundColor: "#222B4D",
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  weekBadgeText: {
    color: C.cyan,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.7,
  },
  graph: {
    height: 150,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-around",
    marginTop: 19,
  },
  graphColumn: {
    flex: 1,
    alignItems: "center",
    height: "100%",
  },
  barArea: {
    flex: 1,
    width: "65%",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  graphBar: {
    width: "100%",
    minHeight: 5,
    borderRadius: 7,
  },
  graphDay: {
    color: C.muted,
    fontSize: 10,
    marginTop: 9,
  },
  graphFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
    flexWrap: "wrap",
    gap: 8,
  },
  graphLegend: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  legendDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: C.purple,
  },
  graphFooterText: {
    color: C.muted,
    fontSize: 9,
  },
  skillRow: {
    marginTop: 19,
  },
  skillInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  skillName: {
    color: C.text,
    fontSize: 11,
    fontWeight: "600",
  },
  skillValue: {
    color: C.white,
    fontSize: 11,
    fontWeight: "700",
  },
  progressTrack: {
    height: 7,
    borderRadius: 10,
    backgroundColor: "#252D4C",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 10,
  },
  goalPanel: {
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },
  goalIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#29224D",
    alignItems: "center",
    justifyContent: "center",
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    marginTop: 20,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#30265E",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: C.white,
    fontSize: 22,
    fontWeight: "900",
  },
  profileName: {
    color: C.white,
    fontSize: 15,
    fontWeight: "800",
  },
  profileEmail: {
    color: C.muted,
    fontSize: 11,
    marginTop: 5,
  },
  profileDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 19,
  },
  profileDetail: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
    gap: 10,
  },
  detailLabel: {
    color: C.muted,
    fontSize: 12,
  },
  detailValue: {
    color: C.white,
    fontSize: 12,
    fontWeight: "700",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 20,
  },
  settingIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: "#222B4D",
    alignItems: "center",
    justifyContent: "center",
  },
  settingTitle: {
    color: C.white,
    fontSize: 12,
    fontWeight: "700",
  },
  settingSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    padding: 15,
    borderWidth: 1,
    borderColor: "#59304D",
    backgroundColor: "#24182E",
    borderRadius: 12,
    marginTop: 17,
  },
  logoutText: {
    color: C.pink,
    fontWeight: "700",
    fontSize: 12,
  },
  comingSoon: {
    minHeight: 350,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.panel,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    padding: 25,
  },
  comingSoonTitle: {
    color: C.white,
    fontSize: 23,
    fontWeight: "800",
    marginTop: 15,
  },
  comingSoonText: {
    color: C.muted,
    fontSize: 12,
    marginTop: 8,
    textAlign: "center",
  },
  backDashboard: {
    marginTop: 22,
    backgroundColor: "#29224D",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
  },
  backDashboardText: {
    color: C.cyan,
    fontWeight: "700",
    fontSize: 12,
  },
  footer: {
    alignItems: "center",
    paddingTop: 30,
  },
  footerText: {
    color: C.muted,
    fontSize: 9,
    letterSpacing: 1,
    textAlign: "center",
  },
  drawerOverlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: "row",
    zIndex: 20,
    elevation: 20,
  },
  drawerBackdrop: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(0, 0, 0, 0.65)",
  },
});
