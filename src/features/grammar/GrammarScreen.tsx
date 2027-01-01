import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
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

const topics = [
  { id: "basics", title: "Grammar Basics", description: "Start with the foundations of grammar.", icon: "book-outline" as const },
  { id: "parts", title: "Parts of Speech", description: "Understand nouns, verbs, adjectives and more.", icon: "layers-outline" as const },
  { id: "sentences", title: "Sentence Structure", description: "Learn how to form correct sentences.", icon: "create-outline" as const },
  { id: "tenses", title: "Tenses and Verbs", description: "Explore actions, time and verb forms.", icon: "time-outline" as const },
  { id: "questions", title: "Questions", description: "Learn how to ask questions naturally.", icon: "help-circle-outline" as const },
  { id: "negation", title: "Negation", description: "Learn how to make negative sentences.", icon: "close-circle-outline" as const },
];

export default function GrammarScreen({ languageName }: Props) {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.headingIcon}>
          <Ionicons name="book-outline" size={27} color={COLORS.pink} />
        </View>
        <View style={styles.headingText}>
          <Text style={styles.title}>Grammar</Text>
          <Text style={styles.subtitle}>Build strong language foundations.</Text>
        </View>
      </View>

      <View style={styles.languageCard}>
        <View>
          <Text style={styles.smallLabel}>LEARNING LANGUAGE</Text>
          <Text style={styles.languageName}>{languageName}</Text>
        </View>
        <Ionicons name="language-outline" size={27} color={COLORS.pink} />
      </View>

      <Text style={styles.sectionTitle}>Explore grammar</Text>
      <Text style={styles.sectionSubtitle}>
        Choose a topic to begin learning.
      </Text>

      {topics.map((topic, index) => {
        const selected = selectedTopic === topic.id;

        return (
          <TouchableOpacity
            key={topic.id}
            activeOpacity={0.8}
            style={[styles.topicCard, selected && styles.topicSelected]}
            onPress={() => setSelectedTopic(selected ? null : topic.id)}
          >
            <View style={styles.topicIcon}>
              <Ionicons name={topic.icon} size={23} color={COLORS.pink} />
            </View>

            <View style={styles.topicInfo}>
              <Text style={styles.topicTitle}>{topic.title}</Text>
              <Text style={styles.topicDescription}>{topic.description}</Text>
            </View>

            <Ionicons
              name={selected ? "chevron-down" : "chevron-forward"}
              size={20}
              color={COLORS.muted}
            />
          </TouchableOpacity>
        );
      })}

      {selectedTopic && (
        <View style={styles.selectionCard}>
          <Text style={styles.selectionTitle}>
            {topics.find((topic) => topic.id === selectedTopic)?.title}
          </Text>
          <Text style={styles.selectionText}>
            This topic is selected. Lessons and exercises can be added here next.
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
    marginBottom: 25,
  },
  smallLabel: { color: COLORS.muted, fontSize: 10, fontWeight: "800", letterSpacing: 1 },
  languageName: { color: COLORS.dark, fontSize: 18, fontWeight: "700", marginTop: 5 },
  sectionTitle: { color: COLORS.dark, fontSize: 19, fontWeight: "800" },
  sectionSubtitle: { color: COLORS.muted, fontSize: 13, marginTop: 5, marginBottom: 15 },
  topicCard: {
    backgroundColor: COLORS.white, borderRadius: 17, padding: 15,
    flexDirection: "row", alignItems: "center", marginBottom: 12,
    borderWidth: 1, borderColor: COLORS.border,
  },
  topicSelected: { borderColor: COLORS.pink, backgroundColor: "#FFF8FC" },
  topicIcon: {
    width: 46, height: 46, borderRadius: 14,
    backgroundColor: "#FCE5F1", alignItems: "center",
    justifyContent: "center", marginRight: 13,
  },
  topicInfo: { flex: 1 },
  topicTitle: { color: COLORS.dark, fontSize: 14, fontWeight: "700" },
  topicDescription: { color: COLORS.muted, fontSize: 11, marginTop: 5, lineHeight: 16 },
  selectionCard: {
    backgroundColor: COLORS.white, borderRadius: 16,
    padding: 17, marginTop: 5, borderColor: COLORS.pink, borderWidth: 1,
  },
  selectionTitle: { color: COLORS.dark, fontSize: 15, fontWeight: "800" },
  selectionText: { color: COLORS.muted, fontSize: 12, marginTop: 7, lineHeight: 19 },
});
