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

<<<<<<< HEAD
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
        <Text style={styles.message}>Loading vocabulary topics...</Text>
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
                  onPress={() => onSelectSubcategory(subcategory.id)}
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
=======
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

const VocabularyCategories: React.FC<VocabularyCategoriesProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  const { width } = useWindowDimensions();

  const columns = width >= 1100 ? 4 : width >= 650 ? 3 : 2;
  const cardWidth = `${100 / columns - 2}%` as `${number}%`;

  const getCategory = (topic: string) =>
    categories.find(
      (category) =>
        category.name.trim().toLowerCase() === topic.toLowerCase()
    );

  return (
    <View style={styles.container}>
      <View style={styles.headingRow}>
        <View>
          <Text style={styles.heading}>Explore Categories</Text>
          <Text style={styles.subheading}>
            Discover words through different topics.
          </Text>
        </View>

        <View style={styles.countBadge}>
          <Text style={styles.countText}>8 Sections · 65 Topics</Text>
        </View>
      </View>

      {sections.map((section, sectionIndex) => (
        <View key={section.title} style={styles.section}>
          <View style={styles.sectionHeading}>
            <View
              style={[
                styles.sectionIconContainer,
                { backgroundColor: section.color },
              ]}
            >
              <Text style={styles.sectionIcon}>{section.icon}</Text>
            </View>

            <View style={styles.sectionTitleContainer}>
              <Text style={styles.sectionTitle}>
                {sectionIndex + 1}. {section.title}
              </Text>
              <Text style={styles.sectionSubtitle}>
                {section.topics.length} learning topics
              </Text>
            </View>
          </View>

          <View style={styles.grid}>
            {section.topics.map((topic, index) => {
              const category = getCategory(topic);
              const isSelected = category?.id === selectedCategory;

              return (
                <TouchableOpacity
                  key={topic}
                  activeOpacity={0.8}
                  disabled={!category}
                  onPress={() =>
                    category && onSelectCategory(category.id)
                  }
                  style={[
                    styles.card,
                    {
                      width: cardWidth,
                      backgroundColor: section.color,
                    },
                    isSelected && styles.selectedCard,
                    !category && styles.disabledCard,
                  ]}
                >
                  <View style={styles.cardTop}>
                    <Text style={styles.topicNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </Text>

                    <Text style={styles.topicArrow}>
                      {category ? "›" : "•"}
                    </Text>
                  </View>

                  <Text style={styles.categoryName}>
                    {topic}
                  </Text>

                  <Text style={styles.wordCount}>
                    {category
                      ? `${category.wordCount ?? 0} words`
                      : "Coming soon"}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      ))}
    </View>
>>>>>>> 55669edd0197af65ce5b572a6772dd6c25fa7862
  );
}

const styles = StyleSheet.create({
  container: {
<<<<<<< HEAD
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
=======
    marginTop: 12,
    marginBottom: 30,
  },

  headingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 28,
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
    backgroundColor: "#F0E3FA",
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
    gap: 14,
>>>>>>> 55669edd0197af65ce5b572a6772dd6c25fa7862
  },

  card: {
<<<<<<< HEAD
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
=======
    minHeight: 135,
    borderRadius: 20,
    padding: 16,
    justifyContent: "space-between",
    borderWidth: 1.5,
    borderColor: "#E7D4EA",
    shadowColor: "#51405F",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.09,
    shadowRadius: 7,
    elevation: 3,
  },

  selectedCard: {
    borderColor: "#C43D88",
    borderWidth: 2.5,
  },

  disabledCard: {
    opacity: 0.8,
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
    fontSize: 16,
    fontWeight: "900",
    lineHeight: 23,
    marginVertical: 10,
  },

  wordCount: {
    color: "#A52D70",
    fontSize: 12,
    fontWeight: "900",
>>>>>>> 55669edd0197af65ce5b572a6772dd6c25fa7862
  },
});
