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

const categories = [
  {
    id: "stories",
    title: "Short Stories",
    description: "Read simple and engaging stories.",
    icon: "book-outline" as const,
  },
  {
    id: "daily",
    title: "Daily Life",
    description: "Explore passages about everyday situations.",
    icon: "sunny-outline" as const,
  },
  {
    id: "culture",
    title: "Culture and Traditions",
    description: "Discover people, places and traditions.",
    icon: "globe-outline" as const,
  },
  {
    id: "articles",
    title: "Articles",
    description: "Build vocabulary through informative reading.",
    icon: "newspaper-outline" as const,
  },
];

export default function ReadingScreen({ languageName }: Props) {
  const [selectedLevel, setSelectedLevel] = useState("Beginner");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.headingIcon}>
          <Ionicons name="reader-outline" size={28} color={COLORS.pink} />
        </View>
        <View style={styles.headingText}>
          <Text style={styles.title}>Reading</Text>
          <Text style={styles.subtitle}>Read more. Understand better.</Text>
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
          <Ionicons name="book" size={30} color={COLORS.white} />
        </View>
        <Text style={styles.heroTitle}>Discover a world through words</Text>
        <Text style={styles.heroText}>
          Improve your reading skills with stories, articles and useful passages.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Choose your reading level</Text>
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

      <Text style={styles.sectionTitle}>Reading categories</Text>
      <Text style={styles.sectionSubtitle}>
        Explore content at your {selectedLevel.toLowerCase()} level.
      </Text>

      {categories.map((category) => {
        const selected = selectedCategory === category.id;

        return (
          <TouchableOpacity
            key={category.id}
            activeOpacity={0.8}
            style={[styles.categoryCard, selected && styles.categorySelected]}
            onPress={() => setSelectedCategory(selected ? null : category.id)}
          >
            <View style={styles.categoryIcon}>
              <Ionicons name={category.icon} size={24} color={COLORS.pink} />
            </View>
            <View style={styles.categoryInfo}>
              <Text style={styles.categoryTitle}>{category.title}</Text>
              <Text style={styles.categoryDescription}>{category.description}</Text>
            </View>
            <Ionicons
              name={selected ? "chevron-down" : "chevron-forward"}
              size={20}
              color={COLORS.muted}
            />
          </TouchableOpacity>
        );
      })}

      {selectedCategory && (
        <View style={styles.noticeCard}>
          <Text style={styles.noticeTitle}>
            {categories.find((item) => item.id === selectedCategory)?.title}
          </Text>
          <Text style={styles.noticeText}>
            This category is selected for {selectedLevel.toLowerCase()} reading
            in {languageName}. Reading passages and comprehension questions
            can be added here next.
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
  categoryCard: {
    backgroundColor: COLORS.white, borderRadius: 17, padding: 15,
    flexDirection: "row", alignItems: "center", marginBottom: 12,
    borderWidth: 1, borderColor: COLORS.border,
  },
  categorySelected: { borderColor: COLORS.pink, backgroundColor: "#FFF8FC" },
  categoryIcon: {
    width: 48, height: 48, borderRadius: 15,
    backgroundColor: "#FCE5F1", alignItems: "center",
    justifyContent: "center", marginRight: 13,
  },
  categoryInfo: { flex: 1 },
  categoryTitle: { color: COLORS.dark, fontSize: 14, fontWeight: "700" },
  categoryDescription: { color: COLORS.muted, fontSize: 11, marginTop: 5, lineHeight: 16 },
  noticeCard: {
    backgroundColor: COLORS.white, borderRadius: 16,
    padding: 17, marginTop: 5, borderWidth: 1, borderColor: COLORS.border,
  },
  noticeTitle: { color: COLORS.dark, fontSize: 14, fontWeight: "800" },
  noticeText: { color: COLORS.muted, fontSize: 12, marginTop: 7, lineHeight: 19 },
});
