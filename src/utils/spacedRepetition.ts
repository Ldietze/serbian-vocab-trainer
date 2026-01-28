import type { RepetitionData, Difficulty } from '../types';

/**
 * SM-2 Spaced Repetition Algorithm
 *
 * Quality ratings:
 * 0 - Complete blackout, no recall
 * 1 - Incorrect, but recognized the answer
 * 2 - Incorrect, but answer seemed easy to recall
 * 3 - Correct with serious difficulty
 * 4 - Correct with some hesitation
 * 5 - Perfect, instant recall
 *
 * For simplicity, we use:
 * - "Show Answer" / Wrong = quality 1
 * - Correct + "Hard" = quality 3
 * - Correct (normal) = quality 4
 * - Correct + "Easy" = quality 5
 */

export type AnswerQuality = 'skip' | 'wrong' | 'hard' | 'good' | 'easy';

const QUALITY_MAP: Record<AnswerQuality, number> = {
  skip: 0,
  wrong: 1,
  hard: 3,
  good: 4,
  easy: 5,
};

function calculateDifficulty(correctCount: number, incorrectCount: number): Difficulty {
  const total = correctCount + incorrectCount;
  if (total === 0) return 'new';
  const accuracy = correctCount / total;
  if (accuracy < 0.5) return 'hard';
  if (accuracy < 0.8) return 'medium';
  return 'easy';
}

export function calculateNextReview(
  currentRepetition: RepetitionData,
  quality: AnswerQuality
): RepetitionData {
  const q = QUALITY_MAP[quality];
  const isCorrect = q >= 3;

  // Update counts
  const correctCount = currentRepetition.correctCount + (isCorrect ? 1 : 0);
  const incorrectCount = currentRepetition.incorrectCount + (isCorrect ? 0 : 1);
  const reviewCount = currentRepetition.reviewCount + 1;
  const consecutiveCorrect = isCorrect ? currentRepetition.consecutiveCorrect + 1 : 0;

  // Calculate new ease factor (minimum 1.3)
  let easeFactor = currentRepetition.easeFactor;
  easeFactor = Math.max(
    1.3,
    easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  );

  // Calculate new interval
  let interval: number;

  if (!isCorrect) {
    // Wrong answer - reset to 1 day (or shorter for very new words)
    interval = 1;
  } else if (consecutiveCorrect === 1) {
    // First correct answer
    interval = 1;
  } else if (consecutiveCorrect === 2) {
    // Second consecutive correct
    interval = 3;
  } else {
    // Subsequent correct answers - multiply by ease factor
    interval = Math.round(currentRepetition.interval * easeFactor);
  }

  // Apply quality modifier
  if (quality === 'easy' && isCorrect) {
    interval = Math.round(interval * 1.3); // Bonus for easy
  } else if (quality === 'hard' && isCorrect) {
    interval = Math.max(1, Math.round(interval * 0.8)); // Penalty for hard
  }

  // Cap interval at 365 days
  interval = Math.min(interval, 365);

  // Calculate next review date
  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + interval);

  return {
    lastReviewDate: new Date().toISOString(),
    nextReviewDate: nextReviewDate.toISOString(),
    interval,
    correctCount,
    incorrectCount,
    reviewCount,
    easeFactor,
    consecutiveCorrect,
    difficulty: calculateDifficulty(correctCount, incorrectCount),
  };
}

/**
 * Get words that are due for review
 */
export function getWordsDueForReview<T extends { repetition: RepetitionData }>(
  words: T[]
): T[] {
  const now = new Date();
  return words.filter(word => new Date(word.repetition.nextReviewDate) <= now);
}

/**
 * Get words sorted by priority (most overdue first)
 */
export function sortByReviewPriority<T extends { repetition: RepetitionData }>(
  words: T[]
): T[] {
  return [...words].sort((a, b) => {
    // New words first (never reviewed)
    if (!a.repetition.lastReviewDate && b.repetition.lastReviewDate) return -1;
    if (a.repetition.lastReviewDate && !b.repetition.lastReviewDate) return 1;

    // Then by due date (most overdue first)
    return a.repetition.nextReviewDate.localeCompare(b.repetition.nextReviewDate);
  });
}

/**
 * Format interval for display
 */
export function formatInterval(days: number): string {
  if (days === 0) return 'now';
  if (days === 1) return '1 day';
  if (days < 7) return `${days} days`;
  if (days < 14) return '1 week';
  if (days < 30) return `${Math.round(days / 7)} weeks`;
  if (days < 60) return '1 month';
  if (days < 365) return `${Math.round(days / 30)} months`;
  return '1 year';
}
