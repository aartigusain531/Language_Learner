
import React, { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import {
  VocabularyWord,
} from "../types/vocabulary.types";

import {
  getVocabularyDetails,
  VocabularyDetails,
} from "../services/vocabularyService";

import { useVocabulary } from "../hooks/useVocabulary";

import VocabularyHeader from "./VocabularyHeader";
import VocabularyCategories from "./VocabularyCategories";
import VocabularyFilters from "./VocabularyFilters";
import VocabularyWordList from "./VocabularyWordList";
import WordDetails from "./WordDetails";

interface VocabularyScreenProps {
  languageCode: string;
  languageName: string;
}

type ScreenView = "categories" | "words" | "details";

const VocabularyScreen: React.FC<VocabularyScreenProps> = ({
  languageCode,
  languageName,
}) => {
  const {
    categories,
    words,
    loading,
    error,
    selectedLevel,
    setSelectedLevel,
    selectedCategory,
    setSelectedCategory,
    selectedAccessTier,
    setSelectedAccessTier,
    search,
    setSearch,
  } = useVocabulary(languageCode);

  const [screen, setScreen] = useState<ScreenView>("categories");
  const [selectedWord, setSelectedWord] =
    useState<VocabularyDetails | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState<string | null>(null);

  const currentCategory = categories.find(
    (category) => category.id === selectedCategory
  );

  const selectCategory = (categoryId: string | undefined) => {
    setSelectedCategory(categoryId);
    setSelectedLevel("ALL");
    setSelectedAccessTier("ALL");
    setSearch("");
    setScreen("words");
  };

  const openWord = async (word: VocabularyWord) => {
    setScreen("details");
    setSelectedWord(null);
    setDetailsError(null);
    setDetailsLoading(true);

    try {
      const details = await getVocabularyDetails(word.id);
      setSelectedWord(details);
    } catch (err) {
      setDetailsError(
        err instanceof Error
          ? err.message
          : "Could not load word details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const goBack = () => {
    if (screen === "details") {
      setScreen("words");
      setSelectedWord(null);
      setDetailsError(null);
    } else if (screen === "words") {
      setScreen("categories");
      setSelectedCategory(undefined);
      setSelectedLevel("ALL");
      setSelectedAccessTier("ALL");
      setSearch("");
    }
  };

  if (screen === "details") {
    return (
      <View style={styles.container}>
        {detailsLoading ? (
          <View style={styles.messageContainer}>
            <ActivityIndicator size="large" color="#D85F9A" />
            <Text style={styles.message}>Loading word details...</Text>
          </View>
        ) : detailsError ? (
          <View style={styles.messageContainer}>
            <Text style={styles.errorText}>{detailsError}</Text>

            <TouchableOpacity
              style={styles.backButton}
              onPress={goBack}
            >
              <Ionicons name="arrow-back" size={20} color="#BD477F" />
              <Text style={styles.backText}>Back to words</Text>
            </TouchableOpacity>
          </View>
        ) : selectedWord ? (
          <WordDetails
            word={selectedWord}
            languageCode={languageCode}
            onClose={goBack}
          />
        ) : null}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {screen === "categories" ? (
          <>
            <VocabularyHeader
              languageName={languageName}
              totalWords={words.length}
            />

            <Text style={styles.intro}>
              Explore vocabulary by topic. Choose a category to begin.
            </Text>

            {loading ? (
              <View style={styles.messageContainer}>
                <ActivityIndicator size="large" color="#D85F9A" />
                <Text style={styles.message}>Loading categories...</Text>
              </View>
            ) : error ? (
              <View style={styles.messageContainer}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : (
              <VocabularyCategories
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={selectCategory}
              />
            )}
          </>
        ) : (
          <>
            <TouchableOpacity
              style={styles.backButton}
              onPress={goBack}
            >
              <Ionicons name="arrow-back" size={20} color="#BD477F" />
              <Text style={styles.backText}>All categories</Text>
            </TouchableOpacity>

            <View style={styles.categoryHeading}>
              <Text style={styles.categoryTitle}>
                {currentCategory?.icon || "📚"}{" "}
                {currentCategory?.name || "Vocabulary"}
              </Text>

              <Text style={styles.categorySubtitle}>
                Learn {languageName} words in this category.
              </Text>
            </View>

            <VocabularyFilters
              selectedLevel={selectedLevel}
              selectedAccessTier={selectedAccessTier}
              search={search}
              onLevelChange={setSelectedLevel}
              onAccessTierChange={setSelectedAccessTier}
              onSearchChange={setSearch}
            />

            {loading ? (
              <View style={styles.messageContainer}>
                <ActivityIndicator size="large" color="#D85F9A" />
                <Text style={styles.message}>Loading words...</Text>
              </View>
            ) : error ? (
              <View style={styles.messageContainer}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : (
              <VocabularyWordList
                words={words}
                onWordPress={openWord}
              />
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ECE0F8",
  },
  content: {
    padding: 18,
    paddingBottom: 30,
  },
  intro: {
    color: "#77748A",
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 20,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 9,
    paddingVertical: 11,
    paddingHorizontal: 14,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginBottom: 20,
  },
  backText: {
    color: "#BD477F",
    fontSize: 13,
    fontWeight: "700",
  },
  categoryHeading: {
    marginBottom: 20,
  },
  categoryTitle: {
    color: "#2D3A50",
    fontSize: 25,
    fontWeight: "800",
  },
  categorySubtitle: {
    color: "#77748A",
    fontSize: 13,
    marginTop: 6,
  },
  messageContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },
  message: {
    marginTop: 12,
    color: "#2D3A50",
    fontSize: 15,
    fontWeight: "600",
  },
  errorText: {
    color: "#C0395B",
    textAlign: "center",
    marginBottom: 18,
  },
});

export default VocabularyScreen;
