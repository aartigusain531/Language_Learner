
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
  Alert,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import VocabularyScreen from "../../features/vocabulary/components/VocabularyScreen";
const C = {
  bg: "#080B20",
  sidebar: "#0D1230",
  panel: "#111831",
  card: "#151E3D",
  cardLight: "#1B2548",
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

const menuGroups = [
  {
    title: "LEARN",
    items: [
      { name: "Dashboard", icon: "grid-outline" },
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
    title: "Vocabulary",
    subtitle: "Build your word power",
    icon: "book-outline",
    color: C.cyan,
    screen: "Vocabulary",
  },
  {
    title: "Grammar",
    subtitle: "Understand sentence structure",
    icon: "create-outline",
    color: C.pink,
    screen: "Grammar",
  },
  {
    title: "Speaking",
    subtitle: "Improve your communication",
    icon: "mic-outline",
    color: C.green,
    screen: "Speaking",
  },
  {
    title: "Listening",
    subtitle: "Train your listening skills",
    icon: "headset-outline",
    color: C.yellow,
    screen: "Listening",
  },
];

const languageCodeMap: Record<string, string> = {
  English: "en",
  Spanish: "es",
  French: "fr",
  Japanese: "ja",
  German: "de",
  Korean: "ko",
  Italian: "it",
  Hindi: "hi",
};

function getParam(value: string | string[] | undefined, fallback: string) {
  if (Array.isArray(value)) return value[0] || fallback;
  return value || fallback;
}

// SIDEBAR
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
          <Text style={styles.brandCaption}>YOUR LEARNING UNIVERSE</Text>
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
        <Text style={styles.sidebarBottomTitle}>Keep exploring ✨</Text>
        <Text style={styles.sidebarBottomText}>
          Every new word takes you somewhere.
        </Text>
      </View>
    </View>
  );
}

// SECTION TITLE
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

// ACTIVITY GRAPH - USED ON PROGRESS PAGE
function ActivityGraph() {
  return (
    <View style={styles.panel}>
      <View style={styles.panelHeader}>
        <View>
          <Text style={styles.panelTitle}>Learning activity</Text>
          <Text style={styles.panelSubtitle}>Your activity this week</Text>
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
          <Text style={styles.graphFooterText}>Learning activity</Text>
        </View>
<<<<<<< HEAD

=======
>>>>>>> 1d88bbeac6e062bdedf368fe36adb919eb7d08d8
        <Text style={styles.graphFooterText}>Demo activity data</Text>
      </View>
    </View>
  );
}

// SKILL PROGRESS - USED ON PROGRESS PAGE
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
      <Text style={styles.panelSubtitle}>Keep growing every day</Text>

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

// LEARNING CARD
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
        <Ionicons name={item.icon as any} size={24} color={item.color} />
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

// MAIN DASHBOARD
export default function Univ_Dashboard() {
  const { width } = useWindowDimensions();
  const params = useLocalSearchParams();

  const isDesktop = width >= 1000;
  const isTablet = width >= 650 && width < 1000;

  const [active, setActive] = useState("Dashboard");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [notifications, setNotifications] = useState(true);
  const [reminders, setReminders] = useState(true);
  const [darkAppearance, setDarkAppearance] = useState(true);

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

  const selectMenu = (item: string) => {
    setActive(item);
    setDrawerOpen(false);
  };

  // DASHBOARD CONTENT
  const renderDashboard = () => (
    <>
      <View style={styles.hero}>
        <View style={styles.heroTextArea}>
          <Text style={styles.heroEyebrow}>YOUR LEARNING JOURNEY</Text>
<<<<<<< HEAD

=======
>>>>>>> 1d88bbeac6e062bdedf368fe36adb919eb7d08d8
          <Text style={styles.heroTitle}>
            Hello, {name.split(" ")[0]}! 👋
          </Text>
          <Text style={styles.heroDescription}>
            Ready to explore something new today?
          </Text>

          <View style={styles.heroTags}>
            <View style={styles.heroTag}>
              <Ionicons name="globe-outline" size={14} color={C.cyan} />
              <Text style={styles.heroTagText}>{language}</Text>
            </View>
            <View style={styles.heroTag}>
              <Ionicons name="school-outline" size={14} color={C.pink} />
              <Text style={styles.heroTagText}>{level}</Text>
            </View>
          </View>
        </View>

        <View style={styles.heroPlanet}>
          <Text style={styles.heroAlien}>👽</Text>
          <View style={styles.heroOrbit} />
          <View style={styles.heroStarOne}>
            <Text>✦</Text>
          </View>
          <View style={styles.heroStarTwo}>
            <Text>✧</Text>
          </View>
        </View>
      </View>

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

      <SectionTitle
        title="Explore your universe"
        subtitle="Choose a skill and start learning."
      />

      <View style={styles.learningGrid}>
        {learningItems.map((item) => (
          <LearningCard
            key={item.title}
            item={item}
            onPress={() => selectMenu(item.screen)}
          />
        ))}
      </View>
<<<<<<< HEAD
=======

      <View style={styles.twoColumn}>
        <View style={{ flex: 1.2 }}>
          <ActivityGraph />
        </View>
        <View style={{ flex: 1 }}>
          <SkillProgress />
        </View>
      </View>

      <View style={styles.goalPanel}>
        <View style={styles.goalIcon}>
          <Ionicons name="rocket-outline" size={23} color={C.purple} />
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

  // PROGRESS PAGE
  const renderProgress = () => (
    <>
      <SectionTitle
        title="Your progress"
        subtitle="See how your language journey is developing."
      />

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statTitle}>Words learned</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statTitle}>Lessons completed</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>0h</Text>
          <Text style={styles.statTitle}>Time spent</Text>
        </View>
      </View>

      <ActivityGraph />

      <View style={{ height: 18 }} />

      <SkillProgress />
    </>
  );

  // SETTINGS PAGE - OPTION 1
  const renderSettings = () => (
    <>
      <View style={styles.settingsIntro}>
        <View>
          <Text style={styles.settingsEyebrow}>ACCOUNT & PREFERENCES</Text>
          <Text style={styles.settingsMainTitle}>Your account</Text>
          <Text style={styles.settingsDescription}>
            Manage your profile, learning setup and app preferences.
          </Text>
        </View>

<<<<<<< HEAD
        <View style={styles.settingsTitleIcon}>
          <Ionicons name="settings-outline" size={25} color={C.cyan} />
        </View>
      </View>

      {/* MY PROFILE */}
      <View style={styles.settingsCard}>
        <View style={styles.settingsCardHeading}>
          <View style={styles.settingsHeadingIcon}>
            <Ionicons name="person-outline" size={18} color={C.cyan} />
          </View>
          <Text style={styles.settingsCardTitle}>My Profile</Text>
        </View>

        <View style={styles.myProfileRow}>
          <View style={styles.profileAvatarLarge}>
            <Text style={styles.profileAvatarLargeText}>
              {name.trim().charAt(0).toUpperCase() || "L"}
=======
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Your profile</Text>
        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {name.charAt(0).toUpperCase()}
>>>>>>> 1d88bbeac6e062bdedf368fe36adb919eb7d08d8
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.myProfileName}>{name}</Text>
            <Text style={styles.myProfileEmail}>{email}</Text>

            <View style={styles.learnerBadge}>
              <Ionicons name="sparkles" size={11} color={C.yellow} />
              <Text style={styles.learnerBadgeText}>Galaxy Learner</Text>
            </View>
          </View>
<<<<<<< HEAD

          <Ionicons
            name="checkmark-circle"
            size={22}
            color={C.green}
          />
=======
          <Ionicons name="person-circle-outline" size={25} color={C.cyan} />
>>>>>>> 1d88bbeac6e062bdedf368fe36adb919eb7d08d8
        </View>

        <TouchableOpacity
          style={styles.editProfileRow}
          activeOpacity={0.8}
          onPress={() => router.push("/profile" as any)}
        >
          <View style={styles.editProfileIcon}>
            <Ionicons name="create-outline" size={18} color={C.cyan} />
          </View>

<<<<<<< HEAD
          <Text style={styles.editProfileText}>Edit profile</Text>

          <Ionicons name="chevron-forward" size={18} color={C.muted} />
        </TouchableOpacity>
      </View>

      {/* LEARNING PREFERENCES */}
      <View style={styles.settingsCard}>
        <View style={styles.settingsCardHeading}>
          <View style={[styles.settingsHeadingIcon, { backgroundColor: "#30264F" }]}>
            <Ionicons name="school-outline" size={18} color={C.purple} />
          </View>

          <View>
            <Text style={styles.settingsCardTitle}>Learning Preferences</Text>
            <Text style={styles.settingsCardSubtitle}>
              Your current learning setup
            </Text>
          </View>
        </View>

        <View style={styles.learningPreferenceRow}>
          <View style={styles.preferenceIconBox}>
            <Ionicons name="globe-outline" size={20} color={C.cyan} />
=======
        <View style={styles.profileDetail}>
          <Text style={styles.detailLabel}>Learning language</Text>
          <Text style={styles.detailValue}>{language}</Text>
        </View>
        <View style={styles.profileDetail}>
          <Text style={styles.detailLabel}>Current level</Text>
          <Text style={styles.detailValue}>{level}</Text>
        </View>
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Preferences</Text>

        <View style={styles.settingRow}>
          <View style={styles.settingIcon}>
            <Ionicons name="notifications-outline" size={20} color={C.cyan} />
>>>>>>> 1d88bbeac6e062bdedf368fe36adb919eb7d08d8
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.preferenceTitle}>Learning language</Text>
            <Text style={styles.preferenceDescription}>
              Your selected language
            </Text>
          </View>

          <Text style={styles.preferenceSelected}>{language}</Text>
        </View>

        <View style={styles.settingsDivider} />

        <View style={styles.learningPreferenceRow}>
          <View style={[styles.preferenceIconBox, { backgroundColor: "#30264F" }]}>
            <Ionicons name="ribbon-outline" size={20} color={C.purple} />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.preferenceTitle}>Current level</Text>
            <Text style={styles.preferenceDescription}>
              Your learning level
            </Text>
          </View>

          <Text style={styles.preferenceSelected}>{level}</Text>
        </View>
      </View>

      {/* APP PREFERENCES */}
      <View style={styles.settingsCard}>
        <View style={styles.settingsCardHeading}>
          <View style={[styles.settingsHeadingIcon, { backgroundColor: "#39243E" }]}>
            <Ionicons name="options-outline" size={18} color={C.pink} />
          </View>

          <View>
            <Text style={styles.settingsCardTitle}>App Preferences</Text>
            <Text style={styles.settingsCardSubtitle}>
              Customize your experience
            </Text>
          </View>
        </View>

        <View style={styles.appPreferenceRow}>
          <View style={styles.appPreferenceIcon}>
            <Ionicons name="notifications-outline" size={19} color={C.cyan} />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.preferenceTitle}>Notifications</Text>
            <Text style={styles.preferenceDescription}>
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

<<<<<<< HEAD
        <View style={styles.appPreferenceRow}>
          <View style={[styles.appPreferenceIcon, { backgroundColor: "#39243E" }]}>
            <Ionicons name="alarm-outline" size={19} color={C.pink} />
=======
        <View style={styles.settingRow}>
          <View style={styles.settingIcon}>
            <Ionicons name="alarm-outline" size={20} color={C.pink} />
>>>>>>> 1d88bbeac6e062bdedf368fe36adb919eb7d08d8
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.preferenceTitle}>Study reminders</Text>
            <Text style={styles.preferenceDescription}>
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

        <View style={styles.appPreferenceRow}>
          <View style={[styles.appPreferenceIcon, { backgroundColor: "#30264F" }]}>
            <Ionicons name="moon-outline" size={19} color={C.purple} />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.preferenceTitle}>Dark appearance</Text>
            <Text style={styles.preferenceDescription}>
              Use the dark galaxy theme
            </Text>
          </View>

          <Switch
            value={darkAppearance}
            onValueChange={setDarkAppearance}
            trackColor={{ false: C.border, true: C.purple }}
            thumbColor={C.white}
          />
        </View>
      </View>

      {/* ACCOUNT & SECURITY */}
      <View style={styles.settingsCard}>
        <View style={styles.settingsCardHeading}>
          <View style={[styles.settingsHeadingIcon, { backgroundColor: "#39243E" }]}>
            <Ionicons
              name="shield-checkmark-outline"
              size={18}
              color={C.pink}
            />
          </View>

          <View>
            <Text style={styles.settingsCardTitle}>Account & Security</Text>
            <Text style={styles.settingsCardSubtitle}>
              Manage your account access
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.securityRow}
          onPress={() =>
            Alert.alert(
              "Change password",
              "Password management is not connected yet."
            )
          }
        >
          <Ionicons name="lock-closed-outline" size={19} color={C.text} />
          <Text style={styles.securityText}>Change password</Text>
          <Ionicons name="chevron-forward" size={18} color={C.muted} />
        </TouchableOpacity>

        <View style={styles.settingsDivider} />

        <TouchableOpacity
          style={styles.securityRow}
          onPress={() =>
            Alert.alert(
              "Privacy & Security",
              "Privacy settings are coming soon."
            )
          }
        >
          <Ionicons name="shield-outline" size={19} color={C.text} />
          <Text style={styles.securityText}>Privacy & security</Text>
          <Ionicons name="chevron-forward" size={18} color={C.muted} />
        </TouchableOpacity>
      </View>

      {/* LOGOUT */}
      <TouchableOpacity
        style={styles.settingsLogout}
        activeOpacity={0.8}
        onPress={() =>
          Alert.alert("Log out", "Are you sure you want to log out?", [
            { text: "Cancel", style: "cancel" },
            {
              text: "Log out",
              style: "destructive",
              onPress: () => router.replace("/Login" as any),
            },
          ])
        }
      >
        <Ionicons name="log-out-outline" size={20} color={C.pink} />
        <Text style={styles.settingsLogoutText}>Log out</Text>
      </TouchableOpacity>
    </>
  );

<<<<<<< HEAD
  // COMING SOON
  const renderComingSoon = (title: string) => (
    <View style={styles.comingSoon}>
      <Ionicons name="planet-outline" size={48} color={C.purple} />

      <Text style={styles.comingSoonTitle}>{title}</Text>

      <Text style={styles.comingSoonText}>
        This learning section is coming soon.
      </Text>

      <TouchableOpacity
        style={styles.backDashboard}
        onPress={() => setActive("Dashboard")}
      >
        <Text style={styles.backDashboardText}>Back to dashboard</Text>
      </TouchableOpacity>
    </View>
  );

  // CONTENT ROUTING
=======
>>>>>>> 1d88bbeac6e062bdedf368fe36adb919eb7d08d8
  const renderContent = () => {
    if (active === "Dashboard") return renderDashboard();
    if (active === "Progress") return renderProgress();
    if (active === "Settings") return renderSettings();

    if (active === "Vocabulary") {
      return (
        <VocabularyScreen
          languageCode={languageCode}
          languageName={language}
        />
      );
    }

    return (
      <View style={styles.comingSoon}>
        <Ionicons name="planet-outline" size={48} color={C.purple} />
        <Text style={styles.comingSoonTitle}>{active}</Text>
        <Text style={styles.comingSoonText}>
          This learning section is coming soon.
        </Text>
        <TouchableOpacity
          style={styles.backDashboard}
          onPress={() => setActive("Dashboard")}
        >
          <Text style={styles.backDashboardText}>Back to dashboard</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      <View style={styles.app}>
        {isDesktop && (
          <Sidebar active={active} onSelect={selectMenu} />
        )}

        <View style={styles.main}>
          {!isDesktop && (
            <View style={styles.mobileHeader}>
              <TouchableOpacity
                onPress={() => setDrawerOpen(true)}
                style={styles.headerIcon}
              >
                <Ionicons name="menu" size={25} color={C.white} />
              </TouchableOpacity>

              <View style={styles.mobileBrand}>
                <Text style={styles.mobileBrandEmoji}>👽</Text>
                <Text style={styles.mobileBrandText}>Language Galaxy</Text>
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

          <ScrollView
            style={styles.content}
            contentContainerStyle={[
              styles.contentContainer,
              {
                paddingHorizontal: isDesktop ? 34 : isTablet ? 25 : 17,
              },
            ]}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.topbar}>
              <View>
                <Text style={styles.topbarTitle}>{active}</Text>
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
                    <Text style={styles.topProfileName}>{name}</Text>
                    <Text style={styles.topProfileEmail}>{email}</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>

            {renderContent()}

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                LANGUAGE GALAXY • YOUR UNIVERSE OF LANGUAGES ✨
              </Text>
            </View>
          </ScrollView>
        </View>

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

// STYLES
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

  // DASHBOARD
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
  },
  heroStarTwo: {
    position: "absolute",
    left: 5,
    bottom: 10,
  },
  statsGrid: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    minWidth: 0,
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

  // PROGRESS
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

  // SETTINGS - OPTION 1
  settingsIntro: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },
  settingsEyebrow: {
    color: C.cyan,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.7,
    marginBottom: 8,
  },
  settingsMainTitle: {
    color: C.white,
    fontSize: 25,
    fontWeight: "900",
  },
  settingsDescription: {
    color: C.muted,
    fontSize: 11,
    marginTop: 6,
  },
  settingsTitleIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: "#202747",
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
  },
  settingsCard: {
    backgroundColor: C.panel,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    padding: 19,
    marginBottom: 16,
  },
  settingsCardHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 20,
  },
  settingsHeadingIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "#202D4B",
    alignItems: "center",
    justifyContent: "center",
  },
  settingsCardTitle: {
    color: C.white,
    fontSize: 14,
    fontWeight: "800",
  },
  settingsCardSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  myProfileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingBottom: 20,
  },
  profileAvatarLarge: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: "#30265E",
    borderWidth: 1,
    borderColor: C.purple,
    alignItems: "center",
    justifyContent: "center",
  },
  profileAvatarLargeText: {
    color: C.white,
    fontSize: 27,
    fontWeight: "900",
  },
  myProfileName: {
    color: C.white,
    fontSize: 15,
    fontWeight: "800",
  },
  myProfileEmail: {
    color: C.muted,
    fontSize: 11,
    marginTop: 5,
  },
  learnerBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 5,
    backgroundColor: "#302B42",
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 5,
    marginTop: 8,
  },
  learnerBadgeText: {
    color: C.yellow,
    fontSize: 9,
    fontWeight: "700",
  },
  editProfileRow: {
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingTop: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  editProfileIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#202D4B",
    alignItems: "center",
    justifyContent: "center",
  },
  editProfileText: {
    flex: 1,
    color: C.cyan,
    fontSize: 12,
    fontWeight: "700",
  },
  learningPreferenceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 8,
  },
  preferenceIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#202D4B",
    alignItems: "center",
    justifyContent: "center",
  },
  preferenceTitle: {
    color: C.white,
    fontSize: 12,
    fontWeight: "700",
  },
  preferenceDescription: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  preferenceSelected: {
    color: C.cyan,
    fontSize: 12,
    fontWeight: "800",
    textAlign: "right",
  },
  settingsDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 13,
  },
  appPreferenceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
  },
  appPreferenceIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#202D4B",
    alignItems: "center",
    justifyContent: "center",
  },
  securityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    paddingVertical: 10,
  },
  securityText: {
    flex: 1,
    color: C.text,
    fontSize: 12,
    fontWeight: "600",
  },
  settingsLogout: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderRadius: 13,
    backgroundColor: "#24182E",
    borderWidth: 1,
    borderColor: "#59304D",
    marginTop: 2,
    marginBottom: 18,
  },
  settingsLogoutText: {
    color: C.pink,
    fontSize: 12,
    fontWeight: "800",
  },

  // COMING SOON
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
