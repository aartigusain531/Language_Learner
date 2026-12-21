import { useEffect, useState } from "react";
import {
  AccessTier,
  CEFRLevel,
  VocabularyFilters,
  VocabularyWord,
} from "../types/vocabulary.types";
import {
  getVocabulary,
  getVocabularyTopics,
  getVocabularySubcategories,
  VocabularyTopic,
  VocabularySubcategory,
} from "../services/vocabularyService";

export const useVocabulary = (languageCode: string) => {
  const [topics, setTopics] = useState<VocabularyTopic[]>([]);
  const [subcategories, setSubcategories] = useState<VocabularySubcategory[]>([]);
  const [words, setWords] = useState<VocabularyWord[]>([]);

  const [selectedSubcategory, setSelectedSubcategory] = useState<string | undefined>();
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel | "ALL">("ALL");
  const [selectedAccessTier, setSelectedAccessTier] = useState<AccessTier | "ALL">("ALL");
  const [search, setSearch] = useState("");

  const [taxonomyLoading, setTaxonomyLoading] = useState(true);
  const [taxonomyError, setTaxonomyError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadTaxonomy = async () => {
      setTaxonomyLoading(true);
      setTaxonomyError(null);

      try {
        const [topicResult, subcategoryResult] = await Promise.all([
          getVocabularyTopics(languageCode),
          getVocabularySubcategories(languageCode),
        ]);

        if (active) {
          setTopics(topicResult);
          setSubcategories(subcategoryResult);
        }
      } catch (err) {
        if (active) {
          setTaxonomyError(
            err instanceof Error ? err.message : "Could not load vocabulary topics."
          );
        }
      } finally {
        if (active) setTaxonomyLoading(false);
      }
    };

    loadTaxonomy();

    return () => {
      active = false;
    };
  }, [languageCode]);

  useEffect(() => {
    let active = true;

    const loadWords = async () => {
      if (!selectedSubcategory) {
        setWords([]);
        setLoading(false);
        setError(null);
        return;
      }

      setLoading(true);
      setError(null);

      const filters: VocabularyFilters = {
        languageCode,
        subcategoryId: selectedSubcategory,
        level: selectedLevel,
        accessTier: selectedAccessTier,
        search,
      };

      try {
        const result = await getVocabulary(filters);
        if (active) setWords(result);
      } catch (err) {
        if (active) {
          setWords([]);
          setError(err instanceof Error ? err.message : "Could not load vocabulary.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadWords();

    return () => {
      active = false;
    };
  }, [
    languageCode,
    selectedSubcategory,
    selectedLevel,
    selectedAccessTier,
    search,
  ]);

  const resetFilters = () => {
    setSelectedLevel("ALL");
    setSelectedAccessTier("ALL");
    setSearch("");
  };

  return {
    topics,
    subcategories,
    words,
    taxonomyLoading,
    taxonomyError,
    loading,
    error,
    selectedSubcategory,
    setSelectedSubcategory,
    selectedLevel,
    setSelectedLevel,
    selectedAccessTier,
    setSelectedAccessTier,
    search,
    setSearch,
    resetFilters,
  };
};
