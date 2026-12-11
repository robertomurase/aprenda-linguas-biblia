export type SupportedLanguage = 'pt' | 'en' | 'ja' | 'fr';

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
  romajiReading?: string;
  furiganaReading?: string;
  conceptId?: string | null;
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
  conceptId?: string | null;
  mastered: boolean;
  dateAdded: string;
}
