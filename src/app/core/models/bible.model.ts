export type SupportedLanguage = 'pt' | 'en' | 'ja' | 'fr';

export interface ParallelWordGroup {
  id: string;
  grammar_pt: string;
  meaning_pt: string;
  root_note?: string;
  linguistic_note?: string;
  translations: {
    pt: { word: string; ipa: string };
    en: { word: string; ipa: string };
    ja: { word: string; romaji: string; furigana?: string };
    fr: { word: string; ipa: string };
  };
}

export interface ConceptTranslation {
  word: string;
  pronunciation?: string;
  ipa?: string;
  partOfSpeech: string;
  meaning: string;
}

export interface Concept {
  id?: string;
  rootNote?: string;
  linguisticNote?: string;
  translations?: Record<SupportedLanguage, ConceptTranslation>;
  pt?: ConceptTranslation;
  en?: ConceptTranslation;
  ja?: ConceptTranslation;
  fr?: ConceptTranslation;
  [key: string]: any;
}

export interface WordToken {
  index: number;
  rawWord: string;
  groupId?: string | null;
  conceptId?: string | null;
  romajiReading?: string;
  furiganaReading?: string;
}

export interface VerseTranslation {
  language: SupportedLanguage;
  versionName: string;
  fullText: string;
  tokens: WordToken[];
}

export interface Verse {
  id: string;
  passageId: string;
  chapter: number;
  verseNumber: number;
  translations: Record<SupportedLanguage, VerseTranslation>;
}

export interface Passage {
  id: string;
  reference: string;
  title: string;
  description: string;
  totalVerses: number;
}

export interface SavedVocabItem {
  id: string;
  rawWord: string;
  language: SupportedLanguage;
  groupId?: string | null;
  conceptId?: string | null;
  mastered: boolean;
  dateAdded: string;
}
