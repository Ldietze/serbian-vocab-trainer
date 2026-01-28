# Data Model & Technical Specifications

## Overview

This document defines the data structures and technical implementation details for the Serbian Vocabulary Trainer app.

---

## Core Data Model

### Vocabulary Word

The fundamental unit of learning in the app.

```typescript
interface VocabularyWord {
  // Identifiers
  id: string;                    // Unique identifier (UUID)
  createdAt: string;             // ISO 8601 timestamp
  
  // Word Data
  serbian: string;               // Serbian word (Latin script)
  german: string;                // German translation
  wordType: WordType;            // Part of speech
  
  // Learning Data
  examples: ExampleSentence[];   // 5 contextual examples
  repetition: RepetitionData;    // Spaced repetition tracking
  
  // Optional Metadata
  notes?: string;                // User notes
  tags?: string[];               // Custom tags
  sourceContext?: string;        // Original sentence (if from import)
}

enum WordType {
  NOUN = "noun",
  VERB = "verb",
  ADJECTIVE = "adjective",
  ADVERB = "adverb",
  PRONOUN = "pronoun",
  PREPOSITION = "preposition",
  CONJUNCTION = "conjunction",
  INTERJECTION = "interjection",
  PHRASE = "phrase"
}
```

---

### Example Sentence

Contextual usage examples for each word.

```typescript
interface ExampleSentence {
  id: string;                    // Unique identifier
  serbian: string;               // Serbian sentence with word in context
  german: string;                // German translation
  hint: string;                  // Brief grammar explanation (no jargon)
  highlightedWord: string;       // The exact form used in this sentence
  context?: string;              // Optional: situation description
}
```

**Example:**
```json
{
  "id": "ex-1",
  "serbian": "Zdravo! Kako si?",
  "german": "Hallo! Wie geht's dir?",
  "hint": "Casual greeting between friends",
  "highlightedWord": "Zdravo"
}
```

---

### Repetition Data

Spaced repetition algorithm state for each word.

```typescript
interface RepetitionData {
  // Review Schedule
  lastReviewDate: string | null; // ISO 8601 timestamp, null if never reviewed
  nextReviewDate: string;        // ISO 8601 timestamp
  interval: number;              // Days until next review
  
  // Performance Tracking
  correctCount: number;          // Total correct answers
  incorrectCount: number;        // Total incorrect answers
  reviewCount: number;           // Total times reviewed
  
  // Algorithm State
  easeFactor: number;            // SM-2 ease factor (1.3 - 2.5)
  consecutiveCorrect: number;    // Streak of correct answers
  
  // Difficulty
  difficulty: Difficulty;        // User-facing difficulty level
}

enum Difficulty {
  NEW = "new",           // Never reviewed
  HARD = "hard",         // < 50% correct
  MEDIUM = "medium",     // 50-80% correct
  EASY = "easy"          // > 80% correct
}
```

---

### Practice Session

Represents a single practice session.

```typescript
interface PracticeSession {
  id: string;
  startTime: string;             // ISO 8601
  endTime?: string;              // ISO 8601, null if ongoing
  
  // Words in this session
  words: SessionWord[];
  
  // Session Stats
  totalWords: number;
  correctCount: number;
  incorrectCount: number;
  skippedCount: number;
  
  // Session Type
  type: SessionType;
}

enum SessionType {
  DAILY = "daily",               // Regular daily practice
  INTENSIVE = "intensive",       // Future: grammar-focused
  REVIEW = "review"              // Reviewing difficult words
}

interface SessionWord {
  wordId: string;
  direction: TranslationDirection;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  timestamp: string;
  viewedExamples: boolean;       // Did user view examples?
}

enum TranslationDirection {
  SERBIAN_TO_GERMAN = "sr-de",
  GERMAN_TO_SERBIAN = "de-sr"
}
```

---

### User Settings

App-wide preferences (future: could include user profile).

```typescript
interface UserSettings {
  // Practice Preferences
  dailyGoal: number;             // Words to review per day
  sessionDuration: number;       // Target minutes per session (15)
  
  // Learning Preferences
  translationDirections: {
    serbianToGerman: boolean;    // Enable SR→DE
    germanToSerbian: boolean;    // Enable DE→SR
  };
  
  // UI Preferences
  theme: "light" | "dark";
  fontSize: "small" | "medium" | "large";
  
  // Notifications (future)
  dailyReminder: boolean;
  reminderTime?: string;         // HH:MM format
}
```

---

## Spaced Repetition Algorithm (SM-2)

### Algorithm Choice

Using **SM-2 (SuperMemo 2)** - proven, simple, effective.

### Implementation

```typescript
function calculateNextReview(
  word: VocabularyWord,
  quality: number  // 0-5 (0=wrong, 5=perfect)
): RepetitionData {
  const rep = word.repetition;
  
  // Update ease factor (1.3 minimum)
  const newEaseFactor = Math.max(
    1.3,
    rep.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  );
  
  // Calculate new interval
  let newInterval: number;
  if (quality < 3) {
    // Incorrect or hard - reset to 1 day
    newInterval = 1;
  } else if (rep.reviewCount === 0) {
    // First review
    newInterval = 1;
  } else if (rep.reviewCount === 1) {
    // Second review
    newInterval = 6;
  } else {
    // Subsequent reviews
    newInterval = Math.round(rep.interval * newEaseFactor);
  }
  
  // Calculate next review date
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + newInterval);
  
  return {
    lastReviewDate: new Date().toISOString(),
    nextReviewDate: nextDate.toISOString(),
    interval: newInterval,
    correctCount: quality >= 3 ? rep.correctCount + 1 : rep.correctCount,
    incorrectCount: quality < 3 ? rep.incorrectCount + 1 : rep.incorrectCount,
    reviewCount: rep.reviewCount + 1,
    easeFactor: newEaseFactor,
    consecutiveCorrect: quality >= 3 ? rep.consecutiveCorrect + 1 : 0,
    difficulty: calculateDifficulty(rep.correctCount, rep.incorrectCount)
  };
}

function calculateDifficulty(correct: number, incorrect: number): Difficulty {
  if (correct + incorrect === 0) return Difficulty.NEW;
  const accuracy = correct / (correct + incorrect);
  if (accuracy < 0.5) return Difficulty.HARD;
  if (accuracy < 0.8) return Difficulty.MEDIUM;
  return Difficulty.EASY;
}
```

### Quality Ratings

```typescript
enum Quality {
  COMPLETE_BLACKOUT = 0,    // No idea
  INCORRECT = 1,            // Wrong answer
  INCORRECT_BUT_CLOSE = 2,  // Almost right
  CORRECT_WITH_DIFFICULTY = 3, // Correct after thinking
  CORRECT_WITH_HESITATION = 4, // Correct, slight hesitation
  PERFECT = 5               // Immediate correct answer
}
```

**MVP Simplification:**
- Correct answer = Quality 4 or 5
- Incorrect answer = Quality 1 or 2
- Future: Add "Hard/Easy" buttons for user to specify quality

---

## Local Storage Schema

### Storage Keys

```typescript
const STORAGE_KEYS = {
  VOCABULARY: 'serbian-vocab-words',
  SESSIONS: 'serbian-vocab-sessions',
  SETTINGS: 'serbian-vocab-settings',
  APP_STATE: 'serbian-vocab-state'
};
```

### Storage Format

All data stored as JSON in localStorage.

```typescript
// Vocabulary storage
localStorage.setItem(
  STORAGE_KEYS.VOCABULARY,
  JSON.stringify({
    version: "1.0",
    lastModified: "2025-01-27T10:30:00Z",
    words: VocabularyWord[]
  })
);

// Session history storage
localStorage.setItem(
  STORAGE_KEYS.SESSIONS,
  JSON.stringify({
    version: "1.0",
    sessions: PracticeSession[]
  })
);
```

### Data Management

```typescript
class VocabularyStore {
  // Get all words
  getAllWords(): VocabularyWord[] {
    const data = localStorage.getItem(STORAGE_KEYS.VOCABULARY);
    return data ? JSON.parse(data).words : [];
  }
  
  // Get words due for review
  getWordsDueForReview(): VocabularyWord[] {
    const words = this.getAllWords();
    const now = new Date();
    return words.filter(word => 
      new Date(word.repetition.nextReviewDate) <= now
    );
  }
  
  // Add new word
  addWord(word: Omit<VocabularyWord, 'id' | 'createdAt'>): VocabularyWord {
    const newWord: VocabularyWord = {
      ...word,
      id: generateUUID(),
      createdAt: new Date().toISOString()
    };
    
    const words = this.getAllWords();
    words.push(newWord);
    this.saveWords(words);
    return newWord;
  }
  
  // Update word (after review)
  updateWord(id: string, updates: Partial<VocabularyWord>): void {
    const words = this.getAllWords();
    const index = words.findIndex(w => w.id === id);
    if (index !== -1) {
      words[index] = { ...words[index], ...updates };
      this.saveWords(words);
    }
  }
  
  // Save to localStorage
  private saveWords(words: VocabularyWord[]): void {
    localStorage.setItem(
      STORAGE_KEYS.VOCABULARY,
      JSON.stringify({
        version: "1.0",
        lastModified: new Date().toISOString(),
        words
      })
    );
  }
}
```

---

## API Structure (Future Backend)

While MVP uses localStorage, design for future backend migration.

### REST Endpoints

```
POST   /api/words              Create new word
GET    /api/words              Get all words
GET    /api/words/:id          Get specific word
PUT    /api/words/:id          Update word
DELETE /api/words/:id          Delete word

GET    /api/words/due          Get words due for review
POST   /api/words/import       Import from sentence

POST   /api/sessions           Create practice session
GET    /api/sessions           Get session history
POST   /api/sessions/:id/review  Record word review

GET    /api/stats              Get learning statistics
```

### Data Migration Path

```typescript
// Future: Export/import for backend migration
function exportData(): string {
  return JSON.stringify({
    vocabulary: localStorage.getItem(STORAGE_KEYS.VOCABULARY),
    sessions: localStorage.getItem(STORAGE_KEYS.SESSIONS),
    settings: localStorage.getItem(STORAGE_KEYS.SETTINGS),
    exportDate: new Date().toISOString(),
    version: "1.0"
  });
}

function importData(jsonData: string): void {
  const data = JSON.parse(jsonData);
  localStorage.setItem(STORAGE_KEYS.VOCABULARY, data.vocabulary);
  localStorage.setItem(STORAGE_KEYS.SESSIONS, data.sessions);
  localStorage.setItem(STORAGE_KEYS.SETTINGS, data.settings);
}
```

---

## Sentence Import Logic

### Parsing Serbian Sentences

```typescript
interface ParsedSentence {
  originalSentence: string;
  words: ParsedWord[];
}

interface ParsedWord {
  text: string;              // Original form in sentence
  lemma: string;             // Base form
  wordType: WordType;
  category: WordCategory;
}

enum WordCategory {
  NEW = "new",               // Not in vocabulary
  KNOWN = "known",           // Already in vocabulary
  FUNCTION = "function"      // Grammatical function word
}

// MVP: Simple word splitting
function parseSentence(sentence: string): ParsedSentence {
  // 1. Split by spaces and punctuation
  const words = sentence
    .toLowerCase()
    .split(/[\s,.!?;:]+/)
    .filter(w => w.length > 0);
  
  // 2. Identify base forms (simplified for MVP)
  const parsedWords = words.map(word => ({
    text: word,
    lemma: getLemma(word),  // Future: proper lemmatization
    wordType: guessWordType(word),
    category: categorizeWord(word, existingVocabulary)
  }));
  
  return {
    originalSentence: sentence,
    words: parsedWords
  };
}

// Function words to skip
const FUNCTION_WORDS = [
  "i", "a", "ali", "ili",      // Conjunctions
  "je", "si", "sam",           // Auxiliary verbs
  "u", "na", "sa", "iz",       // Prepositions
  "mi", "ti", "on", "ona"      // Pronouns (basic)
];
```

### Future Enhancement: Serbian NLP

Consider libraries for proper lemmatization:
- `classla` - Stanford NLP for South Slavic languages
- `spacy-udpipe` - Universal Dependencies models
- Custom dictionary for common forms

---

## Statistics & Analytics

### Metrics to Track

```typescript
interface LearningStatistics {
  // Overall Progress
  totalWords: number;
  newWords: number;
  reviewedWords: number;
  masteredWords: number;      // > 5 consecutive correct
  
  // Performance
  overallAccuracy: number;     // Percentage
  accuracyByWordType: Map<WordType, number>;
  
  // Activity
  totalSessions: number;
  totalReviews: number;
  currentStreak: number;       // Consecutive days
  longestStreak: number;
  
  // Time
  totalStudyTime: number;      // Minutes
  averageSessionTime: number;
  
  // Trends
  wordsLearnedPerWeek: number[];
  accuracyTrend: number[];     // Last 7 days
}

function calculateStatistics(
  words: VocabularyWord[],
  sessions: PracticeSession[]
): LearningStatistics {
  // Implementation details...
}
```

---

## Error Handling

### Validation

```typescript
function validateVocabularyWord(word: Partial<VocabularyWord>): string[] {
  const errors: string[] = [];
  
  if (!word.serbian || word.serbian.trim().length === 0) {
    errors.push("Serbian word is required");
  }
  
  if (!word.german || word.german.trim().length === 0) {
    errors.push("German translation is required");
  }
  
  if (!word.wordType) {
    errors.push("Word type is required");
  }
  
  if (word.examples && word.examples.length !== 5) {
    errors.push("Exactly 5 example sentences required");
  }
  
  return errors;
}
```

### Data Recovery

```typescript
// Backup localStorage data
function createBackup(): void {
  const backup = {
    timestamp: new Date().toISOString(),
    data: {
      vocabulary: localStorage.getItem(STORAGE_KEYS.VOCABULARY),
      sessions: localStorage.getItem(STORAGE_KEYS.SESSIONS),
      settings: localStorage.getItem(STORAGE_KEYS.SETTINGS)
    }
  };
  
  // Store in separate backup key
  localStorage.setItem('serbian-vocab-backup', JSON.stringify(backup));
}

// Restore from backup
function restoreFromBackup(): boolean {
  const backup = localStorage.getItem('serbian-vocab-backup');
  if (!backup) return false;
  
  try {
    const data = JSON.parse(backup);
    localStorage.setItem(STORAGE_KEYS.VOCABULARY, data.data.vocabulary);
    localStorage.setItem(STORAGE_KEYS.SESSIONS, data.data.sessions);
    localStorage.setItem(STORAGE_KEYS.SETTINGS, data.data.settings);
    return true;
  } catch (e) {
    console.error('Backup restoration failed:', e);
    return false;
  }
}
```

---

## Performance Considerations

### Optimization Strategies

1. **Lazy Loading**: Don't load all words at once
2. **Indexing**: Create indexes for quick lookups
3. **Caching**: Cache frequently accessed data
4. **Debouncing**: Debounce search/filter operations

```typescript
// Example: Indexed word lookup
class IndexedVocabularyStore {
  private wordsById: Map<string, VocabularyWord>;
  private wordsByDueDate: VocabularyWord[];
  
  constructor(words: VocabularyWord[]) {
    this.wordsById = new Map(words.map(w => [w.id, w]));
    this.wordsByDueDate = words.sort((a, b) => 
      a.repetition.nextReviewDate.localeCompare(b.repetition.nextReviewDate)
    );
  }
  
  getWord(id: string): VocabularyWord | undefined {
    return this.wordsById.get(id);
  }
  
  getWordsDue(count: number = 10): VocabularyWord[] {
    const now = new Date().toISOString();
    return this.wordsByDueDate
      .filter(w => w.repetition.nextReviewDate <= now)
      .slice(0, count);
  }
}
```

---

## Testing Strategy

### Unit Tests (Future)

```typescript
describe('SpacedRepetition', () => {
  it('should reset interval on incorrect answer', () => {
    const word = createTestWord();
    const updated = calculateNextReview(word, 1); // Incorrect
    expect(updated.interval).toBe(1);
  });
  
  it('should increase interval on correct answer', () => {
    const word = createTestWord({ reviewCount: 2, interval: 6 });
    const updated = calculateNextReview(word, 4); // Correct
    expect(updated.interval).toBeGreaterThan(6);
  });
});
```

---

## Security & Privacy

### Data Privacy
- All data stored locally (no cloud by default)
- No personal information collected
- No analytics or tracking
- User has full control of their data

### Future Backend Considerations
- Encryption at rest
- HTTPS only
- User authentication (optional)
- Data export/deletion rights

---

This data model provides a solid foundation for the MVP while allowing for future enhancements and backend migration.
