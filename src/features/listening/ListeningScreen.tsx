import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  languageName: string;
};

const COLORS = {
  background: "#ECE0F8",
  white: "#FFFFFF",
  pink: "#D85F9A",
  dark: "#2D3A50",
  muted: "#7C8BA3",
  border: "#F0D9EC",
};

const levels = ["Beginner", "Intermediate", "Advanced"];

const activities = [
  {
    id: "everyday",
    title: "Everyday Conversations",
    description: "Listen to common conversations and expressions.",
    icon: "chatbubbles-outline" as const,
  },
  {
    id: "stories",
    title: "Short Stories",
    description: "Improve comprehension through short stories.",
    icon: "book-outline" as const,
  },
  {
    id: "words",
    title: "Word Recognition",
    description: "Train your ears to recognize spoken words.",
    icon: "ear-outline" as const,
  },
  {
    id: "comprehension",
    title: "Listening Comprehension",
    description: "Listen carefully and answer questions.",
    icon: "help-circle-outline" as const,
  },
];

export default function ListeningScreen({ languageName }: Props) {
  const [selectedLevel, setSelectedLevel] = useState("Beginner");
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.headingIcon}>
          <Ionicons name="headset-outline" size={28} color={COLORS.pink} />
        </View>
        <View style={styles.headingText}>
          <Text style={styles.title}>Listening</Text>
          <Text style={styles.subtitle}>Train your ears, understand more.</Text>
        </View>
      </View>

      <View style={styles.languageCard}>
        <View>
          <Text style={styles.smallLabel}>LEARNING LANGUAGE</Text>
          <Text style={styles.languageName}>{languageName}</Text>
        </View>
        <Ionicons name="language-outline" size={27} color={COLORS.pink} />
      </View>

      <View style={styles.heroCard}>
        <View style={styles.heroIcon}>
          <Ionicons name="ear-outline" size={30} color={COLORS.white} />
        </View>
        <Text style={styles.heroTitle}>Listen. Understand. Improve.</Text>
        <Text style={styles.heroText}>
          Practice with lessons designed to improve your listening skills.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Choose your level</Text>
      <View style={styles.levelRow}>
        {levels.map((level) => (
          <TouchableOpacity
            key={level}
            style={[styles.levelButton, selectedLevel === level && styles.levelActive]}
            onPress={() => setSelectedLevel(level)}
          >
            <Text style={[styles.levelText, selectedLevel === level && styles.levelTextActive]}>
              {level}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Listening practice</Text>
      <Text style={styles.sectionSubtitle}>
        Explore activities at your {selectedLevel.toLowerCase()} level.
      </Text>

      {activities.map((activity) => {
        const selected = selectedActivity === activity.id;

        return (
          <TouchableOpacity
            key={activity.id}
            activeOpacity={0.8}
            style={[styles.activityCard, selected && styles.activitySelected]}
            onPress={() => setSelectedActivity(selected ? null : activity.id)}
          >
            <View style={styles.activityIcon}>
              <Ionicons name={activity.icon} size={24} color={COLORS.pink} />
            </View>
            <View style={styles.activityInfo}>
              <Text style={styles.activityTitle}>{activity.title}</Text>
              <Text style={styles.activityDescription}>{activity.description}</Text>
            </View>
            <Ionicons
              name={selected ? "chevron-down" : "chevron-forward"}
              size={20}
              color={COLORS.muted}
            />
          </TouchableOpacity>
        );
      })}

      {selectedActivity && (
        <View style={styles.noticeCard}>
          <Text style={styles.noticeTitle}>Activity selected</Text>
          <Text style={styles.noticeText}>
            {activities.find((item) => item.id === selectedActivity)?.title}
            {" "}is selected for {selectedLevel.toLowerCase()} practice.
            Audio lessons can be added here next.
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 18, paddingBottom: 35 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  headingIcon: {
    width: 58, height: 58, borderRadius: 18,
    backgroundColor: "#FCE5F1", alignItems: "center",
    justifyContent: "center", marginRight: 14,
  },
  headingText: { flex: 1 },
  title: { color: COLORS.dark, fontSize: 25, fontWeight: "800" },
  subtitle: { color: COLORS.muted, fontSize: 13, marginTop: 4 },
  languageCard: {
    backgroundColor: COLORS.white, borderRadius: 18, padding: 18,
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", borderWidth: 1, borderColor: COLORS.border,
    marginBottom: 20,
  },
  smallLabel: { color: COLORS.muted, fontSize: 10, fontWeight: "800", letterSpacing: 1 },
  languageName: { color: COLORS.dark, fontSize: 18, fontWeight: "700", marginTop: 5 },
  heroCard: {
    backgroundColor: COLORS.dark, borderRadius: 22,
    padding: 22, marginBottom: 25,
  },
  heroIcon: {
    width: 55, height: 55, borderRadius: 18,
    backgroundColor: COLORS.pink, alignItems: "center",
    justifyContent: "center", marginBottom: 16,
  },
  heroTitle: { color: COLORS.white, fontSize: 19, fontWeight: "800" },
  heroText: { color: "#E5DDED", fontSize: 13, lineHeight: 20, marginTop: 7 },
  sectionTitle: { color: COLORS.dark, fontSize: 19, fontWeight: "800", marginBottom: 12 },
  sectionSubtitle: { color: COLORS.muted, fontSize: 13, marginTop: -5, marginBottom: 15 },
  levelRow: { flexDirection: "row", gap: 9, marginBottom: 25 },
  levelButton: {
    flex: 1, backgroundColor: COLORS.white, borderRadius: 12,
    paddingVertical: 12, alignItems: "center",
    borderWidth: 1, borderColor: COLORS.border,
  },
  levelActive: { backgroundColor: COLORS.pink, borderColor: COLORS.pink },
  levelText: { color: COLORS.muted, fontSize: 11, fontWeight: "700" },
  levelTextActive: { color: COLORS.white },
  activityCard: {
    backgroundColor: COLORS.white, borderRadius: 17, padding: 15,
    flexDirection: "row", alignItems: "center", marginBottom: 12,
    borderWidth: 1, borderColor: COLORS.border,
  },
  activitySelected: { borderColor: COLORS.pink, backgroundColor: "#FFF8FC" },
  activityIcon: {
    width: 48, height: 48, borderRadius: 15,
    backgroundColor: "#FCE5F1", alignItems: "center",
    justifyContent: "center", marginRight: 13,
  },
  activityInfo: { flex: 1 },
  activityTitle: { color: COLORS.dark, fontSize: 14, fontWeight: "700" },
  activityDescription: { color: COLORS.muted, fontSize: 11, marginTop: 5, lineHeight: 16 },
  noticeCard: {
    backgroundColor: COLORS.white, borderRadius: 16,
    padding: 17, marginTop: 5, borderWidth: 1, borderColor: COLORS.border,
  },
  noticeTitle: { color: COLORS.dark, fontSize: 14, fontWeight: "800" },
  noticeText: { color: COLORS.muted, fontSize: 12, marginTop: 7, lineHeight: 19 },
});
