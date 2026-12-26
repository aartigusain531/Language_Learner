
import React from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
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

const C = {
  bg: "#080B20",
  panel: "#111831",
  card: "#151E3D",
  purple: "#9272FF",
  cyan: "#55DDF5",
  pink: "#F18CCB",
  white: "#FFFFFF",
  text: "#E9EDFF",
  muted: "#929DBD",
  border: "#293456",
};

const CARD_COLORS = [
  "#1B2947",
  "#252044",
  "#173344",
  "#382541",
  "#26334A",
  "#293047",
];

export default function VocabularyCategories({
  topics,
  subcategories,
  loading,
  error,
  onSelectSubcategory,
}: VocabularyCategoriesProps) {
  const { width } = useWindowDimensions();

  const columns = width >= 1100 ? 4 : width >= 650 ? 3 : 2;

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={C.cyan} />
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

  if (topics.length === 0 || subcategories.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>
          No vocabulary topics available yet.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <View style={styles.headingContainer}>
        <Text style={styles.heading}>Explore Categories</Text>
        <Text style={styles.subheading}>
          Discover words through different topics.
        </Text>
      </View>

      {/* BACKEND TOPICS */}
      {topics.map((topic, topicIndex) => {
        const topicSubcategories = subcategories
          .filter((item) => item.topicId === topic.id)
          .sort((a, b) => a.sortOrder - b.sortOrder);

        if (topicSubcategories.length === 0) {
          return null;
        }

        return (
          <View key={topic.id} style={styles.topicSection}>
            <View style={styles.topicHeader}>
              <View style={styles.topicNumber}>
                <Text style={styles.topicNumberText}>
                  {String(topicIndex + 1).padStart(2, "0")}
                </Text>
              </View>

              <View style={styles.topicTitleContainer}>
                <Text style={styles.topicTitle}>
                  {topic.name}
                </Text>

                <Text style={styles.topicSubtitle}>
                  {topicSubcategories.length} learning topics
                </Text>
              </View>
            </View>

            {/* SUBCATEGORY CARDS */}
            <View style={styles.grid}>
              {topicSubcategories.map((subcategory, index) => (
                <Pressable
                  key={subcategory.id}
                  style={({ pressed }) => [
                    styles.card,
                    {
                      width: `${100 / columns - 2}%`,
                      backgroundColor:
                        CARD_COLORS[index % CARD_COLORS.length],
                    },
                    pressed && styles.cardPressed,
                  ]}
                  onPress={() =>
                    onSelectSubcategory(subcategory.id)
                  }
                >
                  <View style={styles.cardTop}>
                    <Text style={styles.cardNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </Text>

                    <Text style={styles.cardArrow}>›</Text>
                  </View>

                  <Text style={styles.cardText}>
                    {subcategory.name}
                  </Text>

                  <View style={styles.cardBottom}>
                    <Text style={styles.exploreText}>
                      Explore words
                    </Text>

                    <View style={styles.cardDot} />
                  </View>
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
    backgroundColor: C.bg,
  },

  content: {
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 40,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: C.bg,
  },

  message: {
    marginTop: 12,
    color: C.text,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },

  error: {
    color: C.pink,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },

  headingContainer: {
    marginBottom: 28,
  },

  heading: {
    color: C.white,
    fontSize: 25,
    fontWeight: "900",
  },

  subheading: {
    color: C.muted,
    fontSize: 14,
    fontWeight: "600",
    marginTop: 7,
  },

  topicSection: {
    marginBottom: 32,
  },

  topicHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 17,
    gap: 12,
  },

  topicNumber: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#29234F",
    borderWidth: 1,
    borderColor: "#51427E",
    alignItems: "center",
    justifyContent: "center",
  },

  topicNumberText: {
    color: C.cyan,
    fontSize: 13,
    fontWeight: "900",
  },

  topicTitleContainer: {
    flex: 1,
  },

  topicTitle: {
    color: C.white,
    fontSize: 20,
    fontWeight: "900",
    letterSpacing: 0.2,
  },

  topicSubtitle: {
    color: C.muted,
    fontSize: 11,
    fontWeight: "600",
    marginTop: 5,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    gap: 12,
  },

  card: {
    minHeight: 125,
    borderRadius: 17,
    padding: 13,
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: C.border,
  },

  cardPressed: {
    borderColor: C.cyan,
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardNumber: {
    color: C.muted,
    fontSize: 10,
    fontWeight: "800",
  },

  cardArrow: {
    color: C.cyan,
    fontSize: 24,
    fontWeight: "700",
  },

  cardText: {
    color: C.text,
    fontSize: 14,
    fontWeight: "800",
    lineHeight: 20,
    marginVertical: 10,
  },

  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  exploreText: {
    color: C.cyan,
    fontSize: 10,
    fontWeight: "700",
  },

  cardDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: C.purple,
  },
});
