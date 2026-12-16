
import { API_BASE_URL } from "../../../config/api";

import {
  VocabularyCategory,
  VocabularyFilters,
  VocabularyWord,
} from "../types/vocabulary.types";

const CATEGORY_ICONS: Record<string, string> = {
  animals: "paw",
  body_parts: "user",
  clothes: "shirt",
  colors: "palette",
  days: "calendar",
  family: "users",
  food_drinks: "utensils",
  fruits: "apple",
  greetings: "hand",
  months: "calendar-days",
  numbers: "hash",
  school: "book",
  travel: "plane",
  vegetables: "carrot",
  weather: "cloud-sun",
  general: "book-open",
};

interface ApiCategory {
  id: string;
  name: string;
  description?: string;
  word_count?: number;
}

interface ApiLocalization {
  language_code: string;
  word: string;
  romanization?: string;
  pronunciation?: string;
  audio_uri?: string;
  meaning?: string;
}

interface ApiExample {
  language_code: string;
  sentence: string;
  translation?: string;
}

interface ApiVocabularyWord {
  id: number;
  englishWord: string;
  englishPronunciation?: string;
  englishAudioUri?: string;
  englishMeaning?: string;
  imageUri?: string;
  categoryId: string;
  level: VocabularyWord["level"];
  accessTier: "free" | "premium";
  localization: ApiLocalization | null;
  examples?: ApiExample[];
}

interface ApiVocabularyDetails
  extends Omit<ApiVocabularyWord, "localization"> {
  localizations: ApiLocalization[];
}

export interface VocabularyDetails extends VocabularyWord {
  localizations: NonNullable<VocabularyWord["localization"]>[];
}

async function request<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const getVocabularyCategories = async (
  languageCode: string
): Promise<VocabularyCategory[]> => {
  const data = await request<ApiCategory[]>(
    `${API_BASE_URL}/vocabulary-concepts/categories?language_code=${encodeURIComponent(languageCode)}`
  );

  return data.map((category) => ({
    id: category.id,
    name: category.name,
    description: category.description || "",
    icon: CATEGORY_ICONS[category.id] || "book",
    wordCount: category.word_count ?? 0,
  }));
};

export const getVocabulary = async (
  filters: VocabularyFilters
): Promise<VocabularyWord[]> => {
  const params = new URLSearchParams();

  params.append("language_code", filters.languageCode);

  if (filters.level && filters.level !== "ALL") {
    params.append("level", filters.level);
  }

  if (filters.categoryId) {
    params.append("category_id", filters.categoryId);
  }

  if (filters.accessTier && filters.accessTier !== "ALL") {
    params.append("access_tier", filters.accessTier);
  }

  if (filters.search?.trim()) {
    params.append("search", filters.search.trim());
  }

  params.append("limit", "200");

  const data = await request<{ items: ApiVocabularyWord[] }>(
    `${API_BASE_URL}/vocabulary-concepts?${params.toString()}`
  );

  return data.items.map((item) => ({
    id: item.id,
    englishWord: item.englishWord,
    englishPronunciation: item.englishPronunciation || "",
    englishAudioUri: item.englishAudioUri || "",
    englishMeaning: item.englishMeaning || "",
    imageUri: item.imageUri || "",
    categoryId: item.categoryId,
    level: item.level,
    accessTier: item.accessTier,
    localization: item.localization
      ? {
          languageCode: item.localization.language_code,
          word: item.localization.word,
          romanization: item.localization.romanization || "",
          pronunciation: item.localization.pronunciation || "",
          audioUri: item.localization.audio_uri || "",
          meaning: item.localization.meaning || "",
        }
      : null,
    examples: (item.examples || []).map((example) => ({
      languageCode: example.language_code,
      sentence: example.sentence,
      translation: example.translation || "",
    })),
  }));
};

// Fetch complete details, including localizations for all supported languages.
export const getVocabularyDetails = async (
  conceptId: number
): Promise<VocabularyDetails> => {
  const item = await request<ApiVocabularyDetails>(
    `${API_BASE_URL}/vocabulary-concepts/${conceptId}`
  );

  return {
    id: item.id,
    englishWord: item.englishWord,
    englishPronunciation: item.englishPronunciation || "",
    englishAudioUri: item.englishAudioUri || "",
    englishMeaning: item.englishMeaning || "",
    imageUri: item.imageUri || "",
    categoryId: item.categoryId,
    level: item.level,
    accessTier: item.accessTier,
    localization: null,
    localizations: item.localizations.map((localization) => ({
      languageCode: localization.language_code,
      word: localization.word,
      romanization: localization.romanization || "",
      pronunciation: localization.pronunciation || "",
      audioUri: localization.audio_uri || "",
      meaning: localization.meaning || "",
    })),
    examples: (item.examples || []).map((example) => ({
      languageCode: example.language_code,
      sentence: example.sentence,
      translation: example.translation || "",
    })),
  };
};
