
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  ActivityIndicator,
  Alert,
  useWindowDimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const C = {
  bg: "#080B20",
  panel: "#111831",
  card: "#192341",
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

export default function ProfileScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= 850;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [language, setLanguage] = useState("English");
  const [level, setLevel] = useState("Beginner");
  const [goals, setGoals] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [originalName, setOriginalName] = useState("");
  const [originalEmail, setOriginalEmail] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const values = await AsyncStorage.multiGet([
        "userName",
        "userEmail",
        "selectedLanguage",
        "selectedLevel",
        "selectedGoals",
      ]);

      const data = Object.fromEntries(values);

      const savedName = data.userName || "Language Learner";
      const savedEmail = data.userEmail || "Add your email";

      setName(savedName);
      setEmail(savedEmail);
      setOriginalName(savedName);
      setOriginalEmail(savedEmail);
      setLanguage(data.selectedLanguage || "English");
      setLevel(data.selectedLevel || "Beginner");

      if (data.selectedGoals) {
        const parsed = JSON.parse(data.selectedGoals);
        setGoals(Array.isArray(parsed) ? parsed : []);
      }
    } catch {
      Alert.alert("Error", "Unable to load your profile.");
    } finally {
      setLoading(false);
    }
  };

  const saveProfile = async () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert("Missing details", "Please enter your name and email.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert("Invalid email", "Please enter a valid email.");
      return;
    }

    try {
      const updatedName = name.trim();
      const updatedEmail = email.trim();

      await AsyncStorage.multiSet([
        ["userName", updatedName],
        ["userEmail", updatedEmail],
      ]);

      setName(updatedName);
      setEmail(updatedEmail);
      setOriginalName(updatedName);
      setOriginalEmail(updatedEmail);
      setEditing(false);

      Alert.alert("Success", "Your profile has been updated.");
    } catch {
      Alert.alert("Error", "Unable to save your profile.");
    }
  };

  const cancelEditing = () => {
    setName(originalName);
    setEmail(originalEmail);
    setEditing(false);
  };

  const handleLogout = () => {
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.multiRemove(["userName", "userEmail"]);
          router.replace("/Login");
        },
      },
    ]);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator size="large" color={C.cyan} />
        <Text style={styles.loadingText}>Loading your profile...</Text>
      </SafeAreaView>
    );
  }

  const initial = name.trim().charAt(0).toUpperCase() || "L";

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.container,
          { paddingHorizontal: isWide ? 38 : 18 },
        ]}
      >
        {/* HEADER */}
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color={C.white} />
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <Text style={styles.pageTitle}>My Profile</Text>
            <Text style={styles.pageSubtitle}>
              Manage your account and learning journey
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons name="person-circle-outline" size={23} color={C.cyan} />
          </View>
        </View>

        {/* PROFILE HERO */}
        <View style={styles.heroCard}>
          <View style={styles.heroGlow} />

          <View style={styles.heroContent}>
            <View style={styles.avatarWrapper}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{initial}</Text>
              </View>
              <View style={styles.avatarStatus} />
            </View>

            <View style={styles.heroDetails}>
              <Text style={styles.heroEyebrow}>YOUR ACCOUNT</Text>
              <Text style={styles.heroName}>{name}</Text>
              <Text style={styles.heroEmail}>{email}</Text>

              <View style={styles.heroTags}>
                <View style={styles.heroTag}>
                  <Ionicons name="globe-outline" size={13} color={C.cyan} />
                  <Text style={styles.heroTagText}>{language}</Text>
                </View>

                <View style={styles.heroTag}>
                  <Ionicons name="school-outline" size={13} color={C.purple} />
                  <Text style={styles.heroTagText}>{level}</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={styles.editButton}
              onPress={() => editing ? cancelEditing() : setEditing(true)}
            >
              <Ionicons
                name={editing ? "close-outline" : "create-outline"}
                size={17}
                color={C.white}
              />
              <Text style={styles.editButtonText}>
                {editing ? "Cancel" : "Edit Profile"}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.heroBottom}>
            <View style={styles.activeIndicator} />
            <Text style={styles.activeLabel}>Profile active</Text>
            <View style={{ flex: 1 }} />
            <Text style={styles.heroBrand}>LANGUAGE GALAXY</Text>
          </View>
        </View>

        {/* MAIN CONTENT */}
        <View style={[styles.mainContent, isWide && styles.mainContentWide]}>

          {/* LEFT COLUMN */}
          <View style={[styles.column, isWide && styles.leftColumn]}>

            {/* PERSONAL INFORMATION */}
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIcon}>
                <Ionicons name="person-outline" size={19} color={C.cyan} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sectionTitle}>Personal information</Text>
                <Text style={styles.sectionSubtitle}>
                  Your basic account details
                </Text>
              </View>
            </View>

            <View style={styles.card}>
              <View style={styles.field}>
                <Text style={styles.fieldLabel}>FULL NAME</Text>
                <View style={[
                  styles.inputContainer,
                  editing && styles.inputFocused,
                ]}>
                  <Ionicons name="person-outline" size={18} color={C.muted} />
                  <TextInput
                    style={styles.input}
                    value={name}
                    onChangeText={setName}
                    editable={editing}
                    placeholder="Your full name"
                    placeholderTextColor={C.muted}
                  />
                  {editing && (
                    <Ionicons name="pencil-outline" size={15} color={C.cyan} />
                  )}
                </View>
              </View>

              <View style={styles.field}>
                <Text style={styles.fieldLabel}>EMAIL ADDRESS</Text>
                <View style={[
                  styles.inputContainer,
                  editing && styles.inputFocused,
                ]}>
                  <Ionicons name="mail-outline" size={18} color={C.muted} />
                  <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    editable={editing}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    placeholder="Your email"
                    placeholderTextColor={C.muted}
                  />
                  {editing && (
                    <Ionicons name="pencil-outline" size={15} color={C.cyan} />
                  )}
                </View>
              </View>

              {editing && (
                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={saveProfile}
                >
                  <Ionicons name="checkmark-circle-outline" size={19} color={C.white} />
                  <Text style={styles.saveButtonText}>Save changes</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* ACCOUNT */}
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIcon, styles.pinkIcon]}>
                <Ionicons name="shield-checkmark-outline" size={19} color={C.pink} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sectionTitle}>Account</Text>
                <Text style={styles.sectionSubtitle}>
                  Manage your account access
                </Text>
              </View>
            </View>

            <View style={styles.card}>
              <View style={styles.accountRow}>
                <View style={styles.accountIcon}>
                  <Ionicons name="lock-closed-outline" size={19} color={C.cyan} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.accountTitle}>Account security</Text>
                  <Text style={styles.accountSubtitle}>
                    Keep your account information safe
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={C.muted} />
              </View>

              <View style={styles.divider} />

              <TouchableOpacity
                style={styles.accountRow}
                onPress={handleLogout}
              >
                <View style={[styles.accountIcon, styles.logoutIcon]}>
                  <Ionicons name="log-out-outline" size={19} color={C.pink} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.logoutTitle}>Log out</Text>
                  <Text style={styles.accountSubtitle}>
                    Sign out of your account
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={C.muted} />
              </TouchableOpacity>
            </View>
          </View>

          {/* RIGHT COLUMN */}
          <View style={[styles.column, isWide && styles.rightColumn]}>

            {/* LEARNING PROFILE */}
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIcon, styles.purpleIcon]}>
                <Ionicons name="school-outline" size={19} color={C.purple} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sectionTitle}>Learning profile</Text>
                <Text style={styles.sectionSubtitle}>
                  Your current learning preferences
                </Text>
              </View>
            </View>

            <View style={styles.card}>
              <View style={styles.learningBox}>
                <View style={styles.learningIcon}>
                  <Ionicons name="language-outline" size={22} color={C.cyan} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.learningLabel}>LEARNING LANGUAGE</Text>
                  <Text style={styles.learningValue}>{language}</Text>
                </View>
                <View style={styles.verified}>
                  <Ionicons name="checkmark" size={15} color={C.green} />
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.learningBox}>
                <View style={[styles.learningIcon, styles.levelIcon]}>
                  <Ionicons name="ribbon-outline" size={22} color={C.purple} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.learningLabel}>CURRENT LEVEL</Text>
                  <Text style={styles.learningValue}>{level}</Text>
                </View>
                <View style={styles.verified}>
                  <Ionicons name="checkmark" size={15} color={C.green} />
                </View>
              </View>
            </View>

            {/* GOALS */}
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIcon, styles.pinkIcon]}>
                <Ionicons name="rocket-outline" size={19} color={C.pink} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sectionTitle}>Learning goals</Text>
                <Text style={styles.sectionSubtitle}>
                  What you want to achieve
                </Text>
              </View>
            </View>

            <View style={styles.card}>
              {goals.length > 0 ? (
                <View style={styles.goalsContainer}>
                  {goals.map((goal) => (
                    <View key={goal} style={styles.goalChip}>
                      <Ionicons
                        name="checkmark-circle"
                        size={15}
                        color={C.cyan}
                      />
                      <Text style={styles.goalText}>{goal}</Text>
                    </View>
                  ))}
                </View>
              ) : (
                <View style={styles.emptyGoals}>
                  <Ionicons name="flag-outline" size={24} color={C.muted} />
                  <Text style={styles.emptyText}>
                    No learning goals selected yet.
                  </Text>
                </View>
              )}
            </View>

            {/* MOTIVATION CARD */}
            <View style={styles.motivationCard}>
              <View style={styles.motivationIcon}>
                <Ionicons name="sparkles-outline" size={21} color={C.cyan} />
              </View>
              <Text style={styles.motivationTitle}>
                Keep exploring!
              </Text>
              <Text style={styles.motivationText}>
                Every word you learn opens a new world. Keep building your language journey.
              </Text>
            </View>
          </View>
        </View>

        <Text style={styles.footer}>
          LANGUAGE GALAXY  •  YOUR UNIVERSE OF LANGUAGES
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: C.bg,
  },
  loading: {
    flex: 1,
    backgroundColor: C.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    color: C.text,
    marginTop: 12,
  },
  container: {
    width: "100%",
    maxWidth: 1350,
    alignSelf: "center",
    paddingTop: 25,
    paddingBottom: 45,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 25,
  },
  backButton: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
  },
  pageTitle: {
    color: C.white,
    fontSize: 25,
    fontWeight: "800",
  },
  pageSubtitle: {
    color: C.muted,
    fontSize: 11,
    marginTop: 5,
  },
  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
  },

  // HERO
  heroCard: {
    backgroundColor: "#151E3C",
    borderWidth: 1,
    borderColor: "#34416A",
    borderRadius: 22,
    padding: 22,
    marginBottom: 28,
    overflow: "hidden",
  },
  heroGlow: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: 100,
    backgroundColor: "#30265E",
    opacity: 0.4,
    right: -65,
    top: -95,
  },
  heroContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 19,
    flexWrap: "wrap",
  },
  avatarWrapper: {
    position: "relative",
  },
  avatar: {
    width: 91,
    height: 91,
    borderRadius: 29,
    backgroundColor: "#30265E",
    borderWidth: 2,
    borderColor: C.purple,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: C.white,
    fontSize: 37,
    fontWeight: "900",
  },
  avatarStatus: {
    position: "absolute",
    width: 15,
    height: 15,
    borderRadius: 9,
    backgroundColor: C.green,
    borderWidth: 3,
    borderColor: "#151E3C",
    right: -2,
    bottom: 3,
  },
  heroDetails: {
    flex: 1,
    minWidth: 170,
  },
  heroEyebrow: {
    color: C.cyan,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.8,
    marginBottom: 7,
  },
  heroName: {
    color: C.white,
    fontSize: 23,
    fontWeight: "900",
  },
  heroEmail: {
    color: C.muted,
    fontSize: 12,
    marginTop: 5,
  },
  heroTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 13,
  },
  heroTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#202C4C",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  heroTagText: {
    color: C.text,
    fontSize: 10,
    fontWeight: "700",
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    backgroundColor: C.purple,
    borderRadius: 11,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },
  editButtonText: {
    color: C.white,
    fontSize: 11,
    fontWeight: "800",
  },
  heroBottom: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: C.border,
    marginTop: 22,
    paddingTop: 15,
  },
  activeIndicator: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: C.green,
    marginRight: 8,
  },
  activeLabel: {
    color: C.green,
    fontSize: 10,
    fontWeight: "700",
  },
  heroBrand: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
  },

  // CONTENT
  mainContent: {
    gap: 27,
  },
  mainContentWide: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  column: {
    flex: 1,
    minWidth: 0,
  },
  leftColumn: {
    flex: 1,
  },
  rightColumn: {
    flex: 1,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 13,
    marginTop: 3,
  },
  sectionIcon: {
    width: 41,
    height: 41,
    borderRadius: 12,
    backgroundColor: "#202D4B",
    alignItems: "center",
    justifyContent: "center",
  },
  purpleIcon: {
    backgroundColor: "#30264F",
  },
  pinkIcon: {
    backgroundColor: "#39243E",
  },
  sectionTitle: {
    color: C.white,
    fontSize: 15,
    fontWeight: "800",
  },
  sectionSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  card: {
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 17,
    padding: 19,
    marginBottom: 25,
  },

  // PERSONAL DETAILS
  field: {
    marginBottom: 17,
  },
  fieldLabel: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 9,
  },
  inputContainer: {
    minHeight: 49,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    gap: 11,
  },
  inputFocused: {
    borderColor: C.purple,
  },
  input: {
    flex: 1,
    color: C.white,
    fontSize: 12,
    paddingVertical: 12,
  },
  saveButton: {
    minHeight: 46,
    backgroundColor: C.purple,
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 3,
  },
  saveButtonText: {
    color: C.white,
    fontSize: 12,
    fontWeight: "800",
  },

  // LEARNING PROFILE
  learningBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    paddingVertical: 5,
  },
  learningIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: "#202D4B",
    alignItems: "center",
    justifyContent: "center",
  },
  levelIcon: {
    backgroundColor: "#30264F",
  },
  learningLabel: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.7,
  },
  learningValue: {
    color: C.white,
    fontSize: 15,
    fontWeight: "800",
    marginTop: 5,
  },
  verified: {
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: "#173A3B",
    alignItems: "center",
    justifyContent: "center",
  },
  divider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 16,
  },

  // GOALS
  goalsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },
  goalChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#202747",
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 9,
    paddingHorizontal: 11,
    paddingVertical: 10,
  },
  goalText: {
    color: C.text,
    fontSize: 11,
    fontWeight: "700",
  },
  emptyGoals: {
    alignItems: "center",
    paddingVertical: 12,
    gap: 9,
  },
  emptyText: {
    color: C.muted,
    fontSize: 11,
  },

  // ACCOUNT
  accountRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 5,
  },
  accountIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#202D4B",
    alignItems: "center",
    justifyContent: "center",
  },
  logoutIcon: {
    backgroundColor: "#39243E",
  },
  accountTitle: {
    color: C.white,
    fontSize: 12,
    fontWeight: "800",
  },
  accountSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 5,
  },
  logoutTitle: {
    color: C.pink,
    fontSize: 12,
    fontWeight: "800",
  },

  // MOTIVATION
  motivationCard: {
    backgroundColor: "#151D3B",
    borderWidth: 1,
    borderColor: "#34416A",
    borderRadius: 17,
    padding: 19,
    marginBottom: 22,
  },
  motivationIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "#202D4B",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  motivationTitle: {
    color: C.white,
    fontSize: 14,
    fontWeight: "800",
  },
  motivationText: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 7,
  },
  footer: {
    color: C.muted,
    textAlign: "center",
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 20,
  },
});
