// Word type (part of speech)
export type WordType =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'pronoun'
  | 'preposition'
  | 'conjunction'
  | 'interjection'
  | 'phrase';

// Difficulty level based on performance
export type Difficulty = 'new' | 'hard' | 'medium' | 'easy';

// Translation direction for practice
export type TranslationDirection = 'sr-de' | 'de-sr';

// Example sentence with context
export interface ExampleSentence {
  id: string;
  serbian: string;
  german: string;
  hint: string;
  highlightedWord: string;
}

// Spaced repetition tracking data
export interface RepetitionData {
  lastReviewDate: string | null;
  nextReviewDate: string;
  interval: number;
  correctCount: number;
  incorrectCount: number;
  reviewCount: number;
  easeFactor: number;
  consecutiveCorrect: number;
  difficulty: Difficulty;
}

// Main vocabulary word structure
export interface VocabularyWord {
  id: string;
  createdAt: string;
  serbian: string;
  german: string;
  wordType: WordType;
  examples: ExampleSentence[];
  repetition: RepetitionData;
  notes?: string;
  tags?: string[];
  sourceContext?: string;
}

// Practice session types
export type SessionType = 'daily' | 'intensive' | 'review';

export interface SessionWord {
  wordId: string;
  direction: TranslationDirection;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  timestamp: string;
  viewedExamples: boolean;
}

export interface PracticeSession {
  id: string;
  startTime: string;
  endTime?: string;
  words: SessionWord[];
  totalWords: number;
  correctCount: number;
  incorrectCount: number;
  skippedCount: number;
  type: SessionType;
}

// User settings
export interface UserSettings {
  dailyGoal: number;
  sessionDuration: number;
  translationDirections: {
    serbianToGerman: boolean;
    germanToSerbian: boolean;
  };
  theme: 'light' | 'dark';
  fontSize: 'small' | 'medium' | 'large';
}
