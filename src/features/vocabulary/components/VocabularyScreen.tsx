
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

import { VocabularyWord } from "../types/vocabulary.types";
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
    topics,
    subcategories,
    words,
    taxonomyLoading,
    taxonomyError,
    loading,
    error,
    selectedSubcategory,
    setSelectedSubcategory,

    selectedAccessTier,
    setSelectedAccessTier,
    search,
    setSearch,
    resetFilters,
  } = useVocabulary(languageCode);

  const [screen, setScreen] = useState<ScreenView>("categories");
  const [selectedWord, setSelectedWord] =
    useState<VocabularyDetails | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState<string | null>(null);

  const currentSubcategory = subcategories.find(
    (item) => item.id === selectedSubcategory
  );

  const totalWords = subcategories.reduce(
    (total, item) => total + item.wordCount,
    0
  );

  const selectSubcategory = (subcategoryId: string) => {
    setSelectedSubcategory(subcategoryId);
    resetFilters();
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
        err instanceof Error ? err.message : "Could not load word details."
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
      setSelectedSubcategory(undefined);
      resetFilters();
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
            <TouchableOpacity style={styles.backButton} onPress={goBack}>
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

  if (screen === "categories") {
    return (
      <View style={styles.container}>
        <View style={styles.headerArea}>
          <VocabularyHeader
            languageName={languageName}
            totalWords={totalWords}
          />
          <Text style={styles.intro}>
            Explore vocabulary by topic. Choose a subcategory to begin.
          </Text>
        </View>

        <VocabularyCategories
          topics={topics}
          subcategories={subcategories}
          loading={taxonomyLoading}
          error={taxonomyError}
          onSelectSubcategory={selectSubcategory}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <TouchableOpacity style={styles.backButton} onPress={goBack}>
          <Ionicons name="arrow-back" size={20} color="#BD477F" />
          <Text style={styles.backText}>All topics</Text>
        </TouchableOpacity>

        <View style={styles.categoryHeading}>
          <Text style={styles.categoryTitle}>
            {currentSubcategory?.name || "Vocabulary"}
          </Text>
          <Text style={styles.categorySubtitle}>
            Learn {languageName} words in this subcategory.
          </Text>
        </View>

        <VocabularyFilters
          selectedAccessTier={selectedAccessTier}
          search={search}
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
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3EAFB",
  },
  headerArea: {
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 10,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 40,
  },
  intro: {
    color: "#77748A",
    fontSize: 15,
    fontWeight: "500",
    lineHeight: 23,
    marginTop: 8,
    marginBottom: 16,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 9,
    paddingVertical: 12,
    paddingHorizontal: 17,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    marginBottom: 24,
    elevation: 2,
  },
  backText: {
    color: "#BD477F",
    fontSize: 14,
    fontWeight: "800",
  },
  categoryHeading: {
    marginBottom: 24,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    elevation: 2,
  },
  categoryTitle: {
    color: "#2D3A50",
    fontSize: 27,
    fontWeight: "800",
  },
  categorySubtitle: {
    color: "#77748A",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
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
    fontWeight: "700",
  },
  errorText: {
    color: "#C0395B",
    textAlign: "center",
    marginBottom: 18,
    fontSize: 14,
  },
});

export default VocabularyScreen;
