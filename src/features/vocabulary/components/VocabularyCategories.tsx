import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";

import { VocabularyCategory } from "../types/vocabulary.types";

interface VocabularyCategoriesProps {
  categories: VocabularyCategory[];
  selectedCategory?: string;
  onSelectCategory: (categoryId: string | undefined) => void;
}

const cardColors = [
  "#FCE5F1",
  "#E8DFF8",
  "#E1F0E8",
  "#FBEBD8",
  "#E2ECFA",
  "#F8E4E5",
];

const VocabularyCategories: React.FC<VocabularyCategoriesProps> = ({
  categories,
  onSelectCategory,
}) => {
  const { width } = useWindowDimensions();
  const columns = width >= 1100 ? 4 : width >= 650 ? 3 : 2;

  return (
    <View style={styles.container}>
      <View style={styles.headingRow}>
        <View>
          <Text style={styles.heading}>Explore Categories</Text>
          <Text style={styles.subheading}>
            Choose a topic to discover new words.
          </Text>
        </View>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{categories.length} topics</Text>
        </View>
      </View>

      <View style={styles.grid}>
        {categories.map((category, index) => (
          <TouchableOpacity
            key={category.id}
            activeOpacity={0.8}
            onPress={() => onSelectCategory(category.id)}
            style={[
              styles.card,
              {
                width: `${100 / columns - 2}%`,
                backgroundColor: cardColors[index % cardColors.length],
              },
            ]}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>{category.icon || "📚"}</Text>
            </View>

            <Text style={styles.categoryName} numberOfLines={2}>
              {category.name}
            </Text>

            <Text style={styles.categoryDescription} numberOfLines={2}>
              {category.description || "Learn useful everyday words"}
            </Text>

            <View style={styles.cardBottom}>
              <Text style={styles.wordCount}>
                {category.wordCount ?? 0} words
              </Text>
              <View style={styles.arrowCircle}>
                <Text style={styles.arrow}>›</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {categories.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            No vocabulary categories are available yet.
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    marginBottom: 25,
  },
  headingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
    gap: 10,
  },
  heading: {
    color: "#2D3A50",
    fontSize: 19,
    fontWeight: "800",
  },
  subheading: {
    color: "#77748A",
    fontSize: 12,
    marginTop: 5,
  },
  countBadge: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  countText: {
    color: "#BD477F",
    fontSize: 11,
    fontWeight: "700",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    gap: 12,
  },
  card: {
    minHeight: 178,
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: "rgba(189,71,127,0.10)",
    justifyContent: "flex-start",
  },
  iconContainer: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.75)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  icon: {
    fontSize: 24,
  },
  categoryName: {
    color: "#2D3A50",
    fontSize: 15,
    fontWeight: "800",
  },
  categoryDescription: {
    color: "#6F7184",
    fontSize: 11,
    lineHeight: 16,
    marginTop: 5,
  },
  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "auto",
    paddingTop: 12,
  },
  wordCount: {
    color: "#BD477F",
    fontSize: 11,
    fontWeight: "700",
  },
  arrowCircle: {
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  arrow: {
    color: "#BD477F",
    fontSize: 21,
    lineHeight: 23,
  },
  empty: {
    padding: 25,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
  },
  emptyText: {
    color: "#77748A",
    textAlign: "center",
  },
});

export default VocabularyCategories;
