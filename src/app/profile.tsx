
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
  card: "#171F3D",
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

      setName(data.userName || "Language Learner");
      setEmail(data.userEmail || "Add your email");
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
      await AsyncStorage.multiSet([
        ["userName", name.trim()],
        ["userEmail", email.trim()],
      ]);

      setEditing(false);
      Alert.alert("Success", "Your profile has been updated.");
    } catch {
      Alert.alert("Error", "Unable to save your profile.");
    }
  };

  const handleLogout = () => {
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.multiRemove([
            "userName",
            "userEmail",
          ]);
          router.replace("/Login");
        },
      },
    ]);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator size="large" color={C.cyan} />
        <Text style={styles.loadingText}>Loading profile...</Text>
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
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color={C.white} />
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <Text style={styles.pageTitle}>My Profile</Text>
            <Text style={styles.pageSubtitle}>
              Manage your personal information and learning preferences.
            </Text>
          </View>
        </View>

        {/* PROFILE BANNER */}
        <View style={styles.profileBanner}>
          <View style={styles.profileMain}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initial}</Text>
            </View>

            <View style={styles.profileIdentity}>
              <Text style={styles.profileLabel}>MY ACCOUNT</Text>

              <Text style={styles.profileName}>{name}</Text>

              <Text style={styles.profileEmail}>{email}</Text>

              <View style={styles.memberTag}>
                <View style={styles.onlineDot} />
                <Text style={styles.memberText}>Language Galaxy Learner</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => {
              if (editing) {
                saveProfile();
              } else {
                setEditing(true);
              }
            }}
          >
            <Ionicons
              name={editing ? "checkmark-outline" : "create-outline"}
              size={17}
              color={C.white}
            />
            <Text style={styles.editButtonText}>
              {editing ? "Save changes" : "Edit profile"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* MAIN CONTENT */}
        <View style={[styles.mainGrid, isWide && styles.wideGrid]}>

          {/* LEFT COLUMN */}
          <View style={styles.column}>

            {/* PERSONAL INFORMATION */}
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  Personal information
                </Text>
                <Text style={styles.sectionSubtitle}>
                  Your basic account details
                </Text>
              </View>
              <Ionicons name="person-outline" size={21} color={C.cyan} />
            </View>

            <View style={styles.panel}>
              <View style={styles.field}>
                <Text style={styles.fieldLabel}>FULL NAME</Text>
                <View style={styles.inputContainer}>
                  <Ionicons
                    name="person-outline"
                    size={18}
                    color={C.muted}
                  />
                  <TextInput
                    style={styles.input}
                    value={name}
                    onChangeText={setName}
                    editable={editing}
                    placeholder="Your full name"
                    placeholderTextColor={C.muted}
                  />
                </View>
              </View>

              <View style={styles.field}>
                <Text style={styles.fieldLabel}>EMAIL ADDRESS</Text>
                <View style={styles.inputContainer}>
                  <Ionicons
                    name="mail-outline"
                    size={18}
                    color={C.muted}
                  />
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
                </View>
              </View>

              {editing && (
                <Text style={styles.editHint}>
                  You can update your name and email here.
                </Text>
              )}
            </View>

            {/* ACCOUNT */}
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Account</Text>
                <Text style={styles.sectionSubtitle}>
                  Manage your account
                </Text>
              </View>
              <Ionicons name="shield-checkmark-outline" size={21} color={C.purple} />
            </View>

            <View style={styles.panel}>
              <TouchableOpacity style={styles.accountRow}>
                <View style={styles.accountIcon}>
                  <Ionicons name="lock-closed-outline" size={19} color={C.purple} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.accountTitle}>Password & security</Text>
                  <Text style={styles.accountSubtitle}>
                    Account security options
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={C.muted} />
              </TouchableOpacity>

              <View style={styles.divider} />

              <TouchableOpacity
                style={styles.accountRow}
                onPress={handleLogout}
              >
                <View style={[styles.accountIcon, { backgroundColor: "#352039" }]}>
                  <Ionicons name="log-out-outline" size={19} color={C.pink} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.accountTitle, { color: C.pink }]}>
                    Log out
                  </Text>
                  <Text style={styles.accountSubtitle}>
                    Sign out of your account
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={C.muted} />
              </TouchableOpacity>
            </View>
          </View>

          {/* RIGHT COLUMN */}
          <View style={styles.column}>

            {/* LEARNING PROFILE */}
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Learning profile</Text>
                <Text style={styles.sectionSubtitle}>
                  Your language learning journey
                </Text>
              </View>
              <Ionicons name="school-outline" size={21} color={C.green} />
            </View>

            <View style={styles.learningCard}>
              <View style={styles.learningTop}>
                <View style={styles.learningIcon}>
                  <Ionicons name="globe-outline" size={23} color={C.cyan} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.learningLabel}>LEARNING LANGUAGE</Text>
                  <Text style={styles.learningValue}>{language}</Text>
                </View>
                <Ionicons name="checkmark-circle" size={20} color={C.green} />
              </View>
              <View style={styles.divider} />
              <View style={styles.learningTop}>
                <View style={[styles.learningIcon, { backgroundColor: "#30244F" }]}>
                  <Ionicons name="school-outline" size={23} color={C.purple} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.learningLabel}>CURRENT LEVEL</Text>
                  <Text style={styles.learningValue}>{level}</Text>
                </View>
                <Ionicons name="checkmark-circle" size={20} color={C.green} />
              </View>
            </View>

            {/* GOALS */}
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Learning goals</Text>
                <Text style={styles.sectionSubtitle}>
                  What you want to achieve
                </Text>
              </View>
              <Ionicons name="rocket-outline" size={21} color={C.pink} />
            </View>

            <View style={styles.panel}>
              {goals.length > 0 ? (
                <View style={styles.goalsGrid}>
                  {goals.map((goal) => (
                    <View key={goal} style={styles.goalChip}>
                      <Ionicons
                        name="checkmark-circle-outline"
                        size={15}
                        color={C.cyan}
                      />
                      <Text style={styles.goalText}>{goal}</Text>
                    </View>
                  ))}
                </View>
              ) : (
                <Text style={styles.emptyText}>
                  You haven't selected any learning goals yet.
                </Text>
              )}
            </View>

            {/* INFO CARD */}
            <View style={styles.noteCard}>
              <View style={styles.noteIcon}>
                <Ionicons name="sparkles-outline" size={21} color={C.yellow || "#FFD27A"} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.noteTitle}>Your journey, your pace.</Text>
                <Text style={styles.noteText}>
                  Keep learning, exploring and discovering new languages.
                </Text>
              </View>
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
    paddingTop: 28,
    paddingBottom: 35,
    width: "100%",
    maxWidth: 1450,
    alignSelf: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 26,
  },
  backButton: {
    width: 43,
    height: 43,
    borderRadius: 12,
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
  profileBanner: {
    backgroundColor: "#151D43",
    borderWidth: 1,
    borderColor: "#34366B",
    borderRadius: 20,
    padding: 23,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 18,
    marginBottom: 30,
  },
  profileMain: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    flex: 1,
    minWidth: 220,
  },
  avatar: {
    width: 78,
    height: 78,
    borderRadius: 25,
    backgroundColor: "#30265E",
    borderWidth: 2,
    borderColor: C.purple,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: C.white,
    fontSize: 31,
    fontWeight: "900",
  },
  profileIdentity: {
    flex: 1,
  },
  profileLabel: {
    color: C.cyan,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: 7,
  },
  profileName: {
    color: C.white,
    fontSize: 22,
    fontWeight: "900",
  },
  profileEmail: {
    color: C.text,
    fontSize: 12,
    marginTop: 5,
  },
  memberTag: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 7,
    backgroundColor: "#202747",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 10,
  },
  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: C.green,
  },
  memberText: {
    color: C.text,
    fontSize: 9,
    fontWeight: "700",
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: C.purple,
    borderRadius: 11,
    paddingHorizontal: 17,
    paddingVertical: 12,
  },
  editButtonText: {
    color: C.white,
    fontSize: 11,
    fontWeight: "800",
  },
  mainGrid: {
    gap: 27,
  },
  wideGrid: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  column: {
    flex: 1,
    minWidth: 0,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
    marginTop: 5,
  },
  sectionTitle: {
    color: C.white,
    fontSize: 17,
    fontWeight: "800",
  },
  sectionSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 5,
  },
  panel: {
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 19,
    marginBottom: 27,
  },
  field: {
    marginBottom: 20,
  },
  fieldLabel: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.1,
    marginBottom: 9,
  },
  inputContainer: {
    minHeight: 47,
    backgroundColor: C.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: C.border,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    gap: 11,
  },
  input: {
    flex: 1,
    color: C.white,
    fontSize: 12,
    paddingVertical: 11,
  },
  editHint: {
    color: C.cyan,
    fontSize: 10,
    marginTop: -5,
  },
  learningCard: {
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    paddingHorizontal: 18,
    marginBottom: 27,
  },
  learningTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    paddingVertical: 17,
  },
  learningIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: "#202D4B",
    alignItems: "center",
    justifyContent: "center",
  },
  learningLabel: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  learningValue: {
    color: C.white,
    fontSize: 16,
    fontWeight: "800",
    marginTop: 5,
  },
  divider: {
    height: 1,
    backgroundColor: C.border,
  },
  goalsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },
  goalChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#202747",
    borderRadius: 9,
    paddingHorizontal: 11,
    paddingVertical: 10,
  },
  goalText: {
    color: C.text,
    fontSize: 11,
    fontWeight: "700",
  },
  emptyText: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 18,
  },
  accountRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
  },
  accountIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#29264C",
    alignItems: "center",
    justifyContent: "center",
  },
  accountTitle: {
    color: C.white,
    fontSize: 12,
    fontWeight: "700",
  },
  accountSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  noteCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    backgroundColor: "#171D3D",
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 15,
    padding: 17,
  },
  noteIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#30264B",
    alignItems: "center",
    justifyContent: "center",
  },
  noteTitle: {
    color: C.white,
    fontSize: 12,
    fontWeight: "800",
  },
  noteText: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
  },
  footer: {
    color: C.muted,
    textAlign: "center",
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 35,
  },
});
