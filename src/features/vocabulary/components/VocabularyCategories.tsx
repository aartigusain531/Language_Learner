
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

const CARD_COLORS = [
  "#F5E8F5",
  "#E8EEF9",
  "#E6F3EE",
  "#FFF0E5",
  "#F0EAFB",
  "#E8F2F7",
];

const sections = [
  {
    title: "Basic Vocabulary",
    icon: "📚",
    color: "#E8DFF8",
    topics: [
      "Numbers",
      "Days of the week",
      "Months",
      "Seasons",
      "Time",
      "Colors",
      "Shapes",
      "Greetings",
      "Common phrases",
      "Question words",
    ],
  },
  {
    title: "Food and Drinks",
    icon: "🍎",
    color: "#FCE5F1",
    topics: [
      "Food",
      "Fruits",
      "Vegetables",
      "Drinks",
      "Breakfast foods",
      "Snacks and desserts",
      "Spices and herbs",
      "Cooking words",
    ],
  },
  {
    title: "People and Body",
    icon: "👨‍👩‍👧",
    color: "#E1F0E8",
    topics: [
      "Family members",
      "Relationships",
      "Body parts",
      "Face and features",
      "Feelings and emotions",
      "Personality",
      "Clothing and accessories",
    ],
  },
  {
    title: "Home and Daily Life",
    icon: "🏡",
    color: "#FBEBD8",
    topics: [
      "Rooms in a house",
      "Furniture",
      "Household objects",
      "Daily routines",
      "Personal hygiene",
      "Chores",
      "School supplies",
    ],
  },
  {
    title: "Places and Travel",
    icon: "✈️",
    color: "#E2ECFA",
    topics: [
      "Places in a city",
      "Countries and nationalities",
      "Transport",
      "Travel vocabulary",
      "Directions",
      "Airport",
      "Hotels and accommodation",
    ],
  },
  {
    title: "Nature and Environment",
    icon: "🌿",
    color: "#E1F0E8",
    topics: [
      "Animals",
      "Birds",
      "Insects",
      "Pets",
      "Weather",
      "Nature",
      "Flowers and plants",
      "Environment",
    ],
  },
  {
    title: "Education and Work",
    icon: "🎓",
    color: "#E8DFF8",
    topics: [
      "School subjects",
      "Professions and jobs",
      "Workplace",
      "Technology and computers",
      "Internet and social media",
      "Office supplies",
    ],
  },
  {
    title: "Shopping and Society",
    icon: "🛍️",
    color: "#FCE5F1",
    topics: [
      "Shopping",
      "Money and prices",
      "Numbers in shopping",
      "Common household purchases",
      "Sports",
      "Hobbies",
      "Music and instruments",
      "Entertainment",
      "Health and illness",
      "Emergency words",
    ],
  },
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

  const getSubcategory = (topicName: string) =>
    subcategories.find(
      (item) =>
        item.name.trim().toLowerCase() ===
          topicName.trim().toLowerCase()
    );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#B52F79" />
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

  if (!topics.length || !subcategories.length) {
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
      <View style={styles.headingRow}>
        <View style={styles.headingContainer}>
          <Text style={styles.heading}>Explore Categories</Text>
          <Text style={styles.subheading}>
            Discover words through different topics.
          </Text>
        </View>

        <View style={styles.countBadge}>
          <Text style={styles.countText}>
            {sections.length} Sections
          </Text>
        </View>
      </View>

      {sections.map((section, sectionIndex) => {
        const availableTopics = section.topics.filter(
          (topic) => !!getSubcategory(topic)
        );

        return (
          <View key={section.title} style={styles.section}>
            <View style={styles.sectionHeading}>
              <View
                style={[
                  styles.sectionIconContainer,
                  { backgroundColor: section.color },
                ]}
              >
                <Text style={styles.sectionIcon}>
                  {section.icon}
                </Text>
              </View>

              <View style={styles.sectionTitleContainer}>
                <Text style={styles.sectionTitle}>
                  {sectionIndex + 1}. {section.title}
                </Text>

                <Text style={styles.sectionSubtitle}>
                  {availableTopics.length} available topics
                </Text>
              </View>
            </View>

            <View style={styles.grid}>
              {section.topics.map((topic, index) => {
                const subcategory = getSubcategory(topic);

                const isSelected =
                  subcategory &&
                  subcategories.some(
                    (item) =>
                      item.id === subcategory.id &&
                      item.id === subcategory.id
                  );

                return (
                  <Pressable
                    key={topic}
                    disabled={!subcategory}
                    onPress={() => {
                      if (subcategory) {
                        onSelectSubcategory(subcategory.id);
                      }
                    }}
                    style={({ pressed }) => [
                      styles.card,
                      {
                        width: `${100 / columns - 2}%`,
                        backgroundColor:
                          CARD_COLORS[index % CARD_COLORS.length],
                      },
                      isSelected && styles.selectedCard,
                      !subcategory && styles.disabledCard,
                      pressed && subcategory && styles.pressedCard,
                    ]}
                  >
                    <View style={styles.cardTop}>
                      <Text style={styles.topicNumber}>
                        {String(index + 1).padStart(2, "0")}
                      </Text>

                      <Text style={styles.topicArrow}>
                        {subcategory ? "›" : "•"}
                      </Text>
                    </View>

                    <Text style={styles.categoryName}>
                      {topic}
                    </Text>

                    <Text style={styles.wordCount}>
                      {subcategory
                        ? "Explore words"
                        : "Coming soon"}
                    </Text>
                  </Pressable>
                );
              })}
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

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  message: {
    marginTop: 12,
    color: "#51405F",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },

  error: {
    color: "#C0392B",
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
  },

  headingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 28,
  },

  headingContainer: {
    flex: 1,
    minWidth: 180,
  },

  heading: {
    color: "#29213F",
    fontSize: 25,
    fontWeight: "900",
  },

  subheading: {
    color: "#716B82",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 6,
  },

  countBadge: {
    backgroundColor: "#F5D7EB",
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#EAB8D8",
  },

  countText: {
    color: "#A52D70",
    fontSize: 13,
    fontWeight: "900",
  },

  section: {
    marginBottom: 36,
  },

  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    gap: 14,
  },

  sectionIconContainer: {
    width: 54,
    height: 54,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },

  sectionIcon: {
    fontSize: 28,
  },

  sectionTitleContainer: {
    flex: 1,
  },

  sectionTitle: {
    color: "#29213F",
    fontSize: 21,
    fontWeight: "900",
  },

  sectionSubtitle: {
    color: "#81778F",
    fontSize: 13,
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
    minHeight: 135,
    borderRadius: 18,
    padding: 14,
    justifyContent: "space-between",
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
    elevation: 3,
  },

  selectedCard: {
    borderColor: "#C43D88",
    borderWidth: 2.5,
  },

  disabledCard: {
    opacity: 0.65,
  },

  pressedCard: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  topicNumber: {
    color: "#78518C",
    fontSize: 12,
    fontWeight: "900",
  },

  topicArrow: {
    color: "#B52F79",
    fontSize: 25,
    fontWeight: "900",
  },

  categoryName: {
    color: "#29213F",
    fontSize: 15,
    fontWeight: "900",
    lineHeight: 22,
    marginVertical: 10,
  },

  wordCount: {
    color: "#A52D70",
    fontSize: 11,
    fontWeight: "800",
  },
});
