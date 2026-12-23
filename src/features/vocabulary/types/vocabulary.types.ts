export type CEFRLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export type AccessTier = "free" | "premium";

export type ProficiencyGroup =
  | "Beginner"
  | "Elementary"
  | "Intermediate"
  | "Advanced";

export interface ProficiencyLevelInfo {
  code: CEFRLevel;
  name: string;
  group: ProficiencyGroup;
  objectives: string[];
}

export const PROFICIENCY_LEVELS: ProficiencyLevelInfo[] = [
  {
    code: "A1",
    name: "Breakthrough",
    group: "Beginner",
    objectives: [
      "Introduce yourself",
      "Understand basic greetings",
      "Talk about family and everyday things",
      "Ask and answer simple questions",
    ],
  },
  {
    code: "A2",
    name: "Waystage",
    group: "Elementary",
    objectives: [
      "Talk about daily routines",
      "Describe people and places",
      "Shop, order food and ask directions",
      "Understand simple everyday conversations",
    ],
  },
  {
    code: "B1",
    name: "Threshold",
    group: "Intermediate",
    objectives: [
      "Talk about experiences and plans",
      "Explain opinions",
      "Handle most travel situations",
      "Understand clear conversations",
    ],
  },
  {
    code: "B2",
    name: "Vantage",
    group: "Intermediate",
    objectives: [
      "Discuss complex topics",
      "Explain arguments in detail",
      "Communicate comfortably with fluent speakers",
      "Understand complex texts",
    ],
  },
  {
    code: "C1",
    name: "Effective Operational Proficiency",
    group: "Advanced",
    objectives: [
      "Understand demanding texts",
      "Express ideas fluently",
      "Use language effectively in professional and academic situations",
    ],
  },
  {
    code: "C2",
    name: "Mastery",
    group: "Advanced",
    objectives: [
      "Understand almost everything heard or read",
      "Express subtle meanings precisely",
      "Handle complex communication fluently",
    ],
  },
];

export interface VocabularyCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  wordCount?: number;
}

export interface VocabularyLocalization {
  languageCode: string;
  word: string;
  romanization: string;
  pronunciation: string;
  audioUri: string;
  meaning: string;
}

export interface WordExample {
  languageCode: string;
  sentence: string;
  translation: string;
}

export interface VocabularyWord {
  id: number;
  englishWord: string;
  englishPronunciation: string;
  englishAudioUri: string;
  englishMeaning: string;
  imageUri: string;
  categoryId: string;
  subcategoryId?: string;
  level: CEFRLevel | null;
  accessTier: AccessTier;
  localization: VocabularyLocalization | null;
  examples: WordExample[];
}

export interface VocabularyFilters {
  languageCode: string;
  level?: CEFRLevel | "ALL";
  categoryId?: string;
  subcategoryId?: string;
  accessTier?: AccessTier | "ALL";
  search?: string;
}
