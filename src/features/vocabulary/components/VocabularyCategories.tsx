
import React from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
<<<<<<< HEAD
  useWindowDimensions,
=======
>>>>>>> 20ffd4cd2654fd35cd9f7eb2cbd9ee0fc53f393b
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
=======
const C = {
  bg: "#080B20",
  panel: "#111831",
  card: "#151E3D",
  cardLight: "#1B2548",
  purple: "#9272FF",
  cyan: "#55DDF5",
  pink: "#F18CCB",
  green: "#5ED6AD",
  yellow: "#FFD27A",
  white: "#FFFFFF",
  text: "#E9EDFF",
  muted: "#929DBD",
  border: "#293456",
};

>>>>>>> 20ffd4cd2654fd35cd9f7eb2cbd9ee0fc53f393b
const CARD_COLORS = [
  "#1B2947",
  "#252044",
  "#173344",
  "#382541",
  "#26334A",
  "#293047",
];

<<<<<<< HEAD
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

=======
>>>>>>> 20ffd4cd2654fd35cd9f7eb2cbd9ee0fc53f393b
export default function VocabularyCategories({
  topics,
  subcategories,
  loading,
  error,
  onSelectSubcategory,
}: VocabularyCategoriesProps) {
<<<<<<< HEAD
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
=======
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={C.cyan} />
>>>>>>> 20ffd4cd2654fd35cd9f7eb2cbd9ee0fc53f393b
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

<<<<<<< HEAD
  if (!topics.length || !subcategories.length) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>
          No vocabulary topics available yet.
=======
  if (topics.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>
          No vocabulary topics available.
>>>>>>> 20ffd4cd2654fd35cd9f7eb2cbd9ee0fc53f393b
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
<<<<<<< HEAD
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
=======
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
>>>>>>> 20ffd4cd2654fd35cd9f7eb2cbd9ee0fc53f393b
                </Text>
              </View>
            </View>

            <View style={styles.grid}>
<<<<<<< HEAD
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
=======
              {topicSubcategories.map((subcategory, index) => (
                <Pressable
                  key={subcategory.id}
                  style={({ pressed }) => [
                    styles.card,
                    {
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
>>>>>>> 20ffd4cd2654fd35cd9f7eb2cbd9ee0fc53f393b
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
    paddingTop: 16,
    paddingBottom: 40,
  },

<<<<<<< HEAD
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
=======
  topicSection: {
    marginBottom: 32,
>>>>>>> 20ffd4cd2654fd35cd9f7eb2cbd9ee0fc53f393b
  },

  topicHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 17,
    gap: 12,
  },

<<<<<<< HEAD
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
=======
  topicNumber: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#29234F",
>>>>>>> 20ffd4cd2654fd35cd9f7eb2cbd9ee0fc53f393b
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

<<<<<<< HEAD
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
=======
  topicTitleContainer: {
>>>>>>> 20ffd4cd2654fd35cd9f7eb2cbd9ee0fc53f393b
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
<<<<<<< HEAD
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
=======
    justifyContent: "space-between",
    rowGap: 13,
  },

  card: {
    width: "48.5%",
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
>>>>>>> 20ffd4cd2654fd35cd9f7eb2cbd9ee0fc53f393b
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

<<<<<<< HEAD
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
=======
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
>>>>>>> 20ffd4cd2654fd35cd9f7eb2cbd9ee0fc53f393b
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
});