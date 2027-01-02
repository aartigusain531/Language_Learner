
import { API_BASE_URL } from "../../../config/api";

import {
  VocabularyCategory,
  VocabularyFilters,
  VocabularyWord,
} from "../types/vocabulary.types";

const resolveImageUri = (uri?: string): string => {
  if (!uri) return "";
  if (uri.startsWith("http://") || uri.startsWith("https://")) return uri;
  return `${API_BASE_URL}${uri.startsWith("/") ? "" : "/"}${uri}`;
};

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

export interface VocabularyTopic {
  id: string;
  name: string;
  description: string;
  sortOrder: number;
  subcategoryCount: number;
  wordCount: number;
}

export interface VocabularySubcategory {
  id: string;
  topicId: string;
  name: string;
  description: string;
  sortOrder: number;
  wordCount: number;
}

interface ApiTopic {
  id: string;
  name: string;
  description?: string;
  sort_order: number;
  subcategory_count: number;
  word_count: number;
}

interface ApiSubcategory {
  id: string;
  topic_id: string;
  name: string;
  description?: string;
  sort_order: number;
  word_count: number;
}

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
  subcategoryId?: string;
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

export const getVocabularyTopics = async (
  languageCode: string
): Promise<VocabularyTopic[]> => {
  const data = await request<ApiTopic[]>(
    `${API_BASE_URL}/vocabulary-concepts/topics?language_code=${encodeURIComponent(languageCode)}`
  );

  return data.map((item) => ({
    id: item.id,
    name: item.name,
    description: item.description || "",
    sortOrder: item.sort_order,
    subcategoryCount: item.subcategory_count,
    wordCount: item.word_count,
  }));
};

export const getVocabularySubcategories = async (
  languageCode: string,
  topicId?: string
): Promise<VocabularySubcategory[]> => {
  const params = new URLSearchParams({
    language_code: languageCode,
  });

  if (topicId) {
    params.append("topic_id", topicId);
  }

  const data = await request<ApiSubcategory[]>(
    `${API_BASE_URL}/vocabulary-concepts/subcategories?${params.toString()}`
  );

  return data.map((item) => ({
    id: item.id,
    topicId: item.topic_id,
    name: item.name,
    description: item.description || "",
    sortOrder: item.sort_order,
    wordCount: item.word_count,
  }));
};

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
  const PAGE_SIZE = 200;
  let offset = 0;
  const allItems: ApiVocabularyWord[] = [];

  while (true) {
    const params = new URLSearchParams();

    params.append("language_code", filters.languageCode);
    params.append("limit", String(PAGE_SIZE));
    params.append("offset", String(offset));

    if (filters.level && filters.level !== "ALL") {
      params.append("level", filters.level);
    }

    if (filters.categoryId) {
      params.append("category_id", filters.categoryId);
    }

    if (filters.subcategoryId) {
      params.append("subcategory_id", filters.subcategoryId);
    }

    if (filters.accessTier && filters.accessTier !== "ALL") {
      params.append("access_tier", filters.accessTier);
    }

    if (filters.search?.trim()) {
      params.append("search", filters.search.trim());
    }

    const data = await request<{ items: ApiVocabularyWord[] }>(
      `${API_BASE_URL}/vocabulary-concepts?${params.toString()}`
    );

    allItems.push(...data.items);

    if (data.items.length < PAGE_SIZE) {
      break;
    }

    offset += PAGE_SIZE;
  }

  return allItems.map((item) => ({
    id: item.id,
    englishWord: item.englishWord,
    englishPronunciation: item.englishPronunciation || "",
    englishAudioUri: item.englishAudioUri || "",
    englishMeaning: item.englishMeaning || "",
    imageUri: resolveImageUri(item.imageUri),
    categoryId: item.categoryId,
    subcategoryId: item.subcategoryId,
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
    imageUri: resolveImageUri(item.imageUri),
    categoryId: item.categoryId,
    subcategoryId: item.subcategoryId,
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
