import type { VocabularyWord, UserSettings } from '../types/vocabulary';

// Storage keys - all data is namespaced to avoid conflicts
const STORAGE_KEYS = {
  VOCABULARY: 'serbian-vocab-words',
  SESSIONS: 'serbian-vocab-sessions',
  SETTINGS: 'serbian-vocab-settings',
} as const;

// Vocabulary data wrapper with version for future migrations
interface VocabularyData {
  version: string;
  lastModified: string;
  words: VocabularyWord[];
}

// Generate a unique ID (simple UUID v4 implementation)
export function generateId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// Get all vocabulary words
export function getAllWords(): VocabularyWord[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.VOCABULARY);
    if (!data) return [];
    const parsed: VocabularyData = JSON.parse(data);
    return parsed.words || [];
  } catch (error) {
    console.error('Error loading vocabulary:', error);
    return [];
  }
}

// Save all words to storage
function saveWords(words: VocabularyWord[]): void {
  const data: VocabularyData = {
    version: '1.0',
    lastModified: new Date().toISOString(),
    words,
  };
  localStorage.setItem(STORAGE_KEYS.VOCABULARY, JSON.stringify(data));
}

// Add a new word
export function addWord(
  word: Omit<VocabularyWord, 'id' | 'createdAt' | 'repetition'>
): VocabularyWord {
  const now = new Date().toISOString();
  const newWord: VocabularyWord = {
    ...word,
    id: generateId(),
    createdAt: now,
    repetition: {
      lastReviewDate: null,
      nextReviewDate: now, // Due immediately for first review
      interval: 0,
      correctCount: 0,
      incorrectCount: 0,
      reviewCount: 0,
      easeFactor: 2.5, // Default SM-2 ease factor
      consecutiveCorrect: 0,
      difficulty: 'new',
    },
  };

  const words = getAllWords();
  words.push(newWord);
  saveWords(words);
  return newWord;
}

// Update an existing word
export function updateWord(id: string, updates: Partial<VocabularyWord>): VocabularyWord | null {
  const words = getAllWords();
  const index = words.findIndex((w) => w.id === id);
  if (index === -1) return null;

  words[index] = { ...words[index], ...updates };
  saveWords(words);
  return words[index];
}

// Delete a word
export function deleteWord(id: string): boolean {
  const words = getAllWords();
  const filteredWords = words.filter((w) => w.id !== id);
  if (filteredWords.length === words.length) return false;

  saveWords(filteredWords);
  return true;
}

// Get words that are due for review
export function getWordsDueForReview(): VocabularyWord[] {
  const words = getAllWords();
  const now = new Date().toISOString();
  return words.filter((word) => word.repetition.nextReviewDate <= now);
}

// Get a single word by ID
export function getWordById(id: string): VocabularyWord | null {
  const words = getAllWords();
  return words.find((w) => w.id === id) || null;
}

// Get default user settings
export function getDefaultSettings(): UserSettings {
  return {
    dailyGoal: 20,
    sessionDuration: 15,
    translationDirections: {
      serbianToGerman: true,
      germanToSerbian: true,
    },
    theme: 'light',
    fontSize: 'medium',
  };
}

// Get user settings
export function getSettings(): UserSettings {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!data) return getDefaultSettings();
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading settings:', error);
    return getDefaultSettings();
  }
}

// Save user settings
export function saveSettings(settings: UserSettings): void {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}
