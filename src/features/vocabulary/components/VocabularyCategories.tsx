import React from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,

  View,

} from "react-native";

import {
  VocabularyTopic,
  VocabularySubcategory,
} from "../services/vocabularyService";

interface VocabularyCategoriesProps {
  topics: VocabularyTopic[];
  subcategories: VocabularySubcategory[];
  loading: boolean;
  error: string | null;
  onSelectSubcategory: (subcategoryId: string) => void;
}


const CARD_COLORS = [
  "#F5E8F5",
  "#E8EEF9",
  "#E6F3EE",
  "#FFF0E5",
  "#F0EAFB",
  "#E8F2F7",
];

export default function VocabularyCategories({
  topics,
  subcategories,
  loading,
  error,
  onSelectSubcategory,
}: VocabularyCategoriesProps) {
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#D85F9A" />
        <Text style={styles.message}>
          Loading vocabulary topics...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {topics.map((topic) => {
        const topicSubcategories = subcategories
          .filter((item) => item.topicId === topic.id)
          .sort((a, b) => a.sortOrder - b.sortOrder);

        return (
          <View key={topic.id} style={styles.topicSection}>
            <Text style={styles.topicTitle}>{topic.name}</Text>

            <View style={styles.grid}>
              {topicSubcategories.map((subcategory, index) => (
                <Pressable
                  key={subcategory.id}
                  style={[
                    styles.card,
                    {
                      backgroundColor:
                        CARD_COLORS[index % CARD_COLORS.length],
                    },
                  ]}
                  onPress={() =>
                    onSelectSubcategory(subcategory.id)
                  }
                >
                  <Text style={styles.cardText}>
                    {subcategory.name}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        );
      })}
    </ScrollView>
  );

}

const styles = StyleSheet.create({
  container: {

    flex: 1,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 40,
  },
  topicSection: {
    marginBottom: 34,
  },
  topicTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#2D3A50",
    textAlign: "center",
    marginBottom: 19,
    letterSpacing: 0.3,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 14,
  },
  card: {

    width: "31.5%",
    minHeight: 118,
    borderRadius: 18,
    paddingHorizontal: 9,
    paddingVertical: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFFFFF",
    elevation: 3,
  },
  cardText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#2D3A50",
    textAlign: "center",
    lineHeight: 21,
    letterSpacing: 0.1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  message: {
    marginTop: 12,
    color: "#2D3A50",
    fontSize: 14,
    fontWeight: "600",
  },
  error: {
    color: "#C0392B",
    textAlign: "center",

  },
});
