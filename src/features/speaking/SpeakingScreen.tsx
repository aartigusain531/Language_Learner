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

const activities = [
  {
    id: "pronunciation",
    title: "Pronunciation Practice",
    description: "Practice saying words clearly and naturally.",
    icon: "volume-high-outline" as const,
    tag: "FOUNDATION",
  },
  {
    id: "conversation",
    title: "AI Conversation",
    description: "Practice everyday conversations with an AI tutor.",
    icon: "chatbubbles-outline" as const,
    tag: "AI PRACTICE",
  },
  {
    id: "daily",
    title: "Daily Speaking",
    description: "Talk about familiar topics and daily situations.",
    icon: "mic-outline" as const,
    tag: "DAILY PRACTICE",
  },
];

export default function SpeakingScreen({ languageName }: Props) {
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.headingIcon}>
          <Ionicons name="mic-outline" size={28} color={COLORS.pink} />
        </View>
        <View style={styles.headingText}>
          <Text style={styles.title}>Speaking</Text>
          <Text style={styles.subtitle}>Find your voice in a new language.</Text>
        </View>
      </View>

      <View style={styles.languageCard}>
        <View>
          <Text style={styles.smallLabel}>PRACTICE LANGUAGE</Text>
          <Text style={styles.languageName}>{languageName}</Text>
        </View>
        <Ionicons name="language-outline" size={27} color={COLORS.pink} />
      </View>

      <View style={styles.heroCard}>
        <View style={styles.heroIcon}>
          <Ionicons name="chatbubbles" size={31} color={COLORS.white} />
        </View>
        <Text style={styles.heroTitle}>Speak with confidence</Text>
        <Text style={styles.heroText}>
          Build your speaking skills one small conversation at a time.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Practice your speaking</Text>
      <Text style={styles.sectionSubtitle}>
        Choose an activity to explore.
      </Text>

      {activities.map((activity) => {
        const selected = selectedActivity === activity.id;

        return (
          <TouchableOpacity
            key={activity.id}
            activeOpacity={0.8}
            style={[styles.activityCard, selected && styles.activitySelected]}
            onPress={() =>
              setSelectedActivity(selected ? null : activity.id)
            }
          >
            <View style={styles.activityIcon}>
              <Ionicons name={activity.icon} size={24} color={COLORS.pink} />
            </View>

            <View style={styles.activityInfo}>
              <Text style={styles.tag}>{activity.tag}</Text>
              <Text style={styles.activityTitle}>{activity.title}</Text>
              <Text style={styles.activityDescription}>
                {activity.description}
              </Text>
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
          <Ionicons
            name="information-circle-outline"
            size={22}
            color={COLORS.pink}
          />
          <View style={styles.noticeTextWrap}>
            <Text style={styles.noticeTitle}>Activity selected</Text>
            <Text style={styles.noticeText}>
              {activities.find((item) => item.id === selectedActivity)?.title}
              {" "}will be available here when its practice feature is added.
            </Text>
          </View>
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
  heroTitle: { color: COLORS.white, fontSize: 20, fontWeight: "800" },
  heroText: { color: "#E5DDED", fontSize: 13, lineHeight: 20, marginTop: 7 },
  sectionTitle: { color: COLORS.dark, fontSize: 19, fontWeight: "800" },
  sectionSubtitle: { color: COLORS.muted, fontSize: 13, marginTop: 5, marginBottom: 15 },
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
  tag: { color: COLORS.pink, fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  activityTitle: { color: COLORS.dark, fontSize: 14, fontWeight: "700", marginTop: 4 },
  activityDescription: { color: COLORS.muted, fontSize: 11, marginTop: 5, lineHeight: 16 },
  noticeCard: {
    backgroundColor: COLORS.white, borderRadius: 16,
    padding: 15, marginTop: 5, flexDirection: "row",
    alignItems: "flex-start", borderWidth: 1, borderColor: COLORS.border,
  },
  noticeTextWrap: { flex: 1, marginLeft: 10 },
  noticeTitle: { color: COLORS.dark, fontSize: 14, fontWeight: "800" },
  noticeText: { color: COLORS.muted, fontSize: 12, marginTop: 5, lineHeight: 18 },
});
