import { useEffect, useState } from "react";

import {
  AccessTier,
  CEFRLevel,
  VocabularyCategory,
  VocabularyFilters,
  VocabularyWord,
} from "../types/vocabulary.types";

import {
  getVocabulary,
  getVocabularyCategories,
} from "../services/vocabularyService";

export const useVocabulary = (languageCode: string) => {
  const [categories, setCategories] = useState<VocabularyCategory[]>([]);
  const [words, setWords] = useState<VocabularyWord[]>([]);

  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel | "ALL">("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(
    undefined
  );
  const [selectedAccessTier, setSelectedAccessTier] = useState<
    AccessTier | "ALL"
  >("ALL");

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadCategories = async () => {
      try {
        const result = await getVocabularyCategories(languageCode);

        if (active) {
          setCategories(result);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Could not load categories."
          );
        }
      }
    };

    loadCategories();

    return () => {
      active = false;
    };
  }, [languageCode]);

  useEffect(() => {
    let active = true;

    const loadWords = async () => {
      setLoading(true);
      setError(null);

      const filters: VocabularyFilters = {
        languageCode,
        level: selectedLevel,
        categoryId: selectedCategory,
        accessTier: selectedAccessTier,
        search,
      };

      try {
        const result = await getVocabulary(filters);

        if (active) {
          setWords(result);
        }
      } catch (err) {
        if (active) {
          setWords([]);
          setError(
            err instanceof Error ? err.message : "Could not load vocabulary."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadWords();

    return () => {
      active = false;
    };
  }, [
    languageCode,
    selectedLevel,
    selectedCategory,
    selectedAccessTier,
    search,
  ]);

  const resetFilters = () => {
    setSelectedLevel("ALL");
    setSelectedCategory(undefined);
    setSelectedAccessTier("ALL");
    setSearch("");
  };

  return {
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
    resetFilters,
  };
};
