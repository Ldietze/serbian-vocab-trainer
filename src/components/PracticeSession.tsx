import { useState, useEffect, useRef } from 'react';
import { getAllWords, updateWord } from '../utils/storage';
import {
  calculateNextReview,
  getWordsDueForReview,
  sortByReviewPriority,
  type AnswerQuality,
} from '../utils/spacedRepetition';
import type { VocabularyWord, TranslationDirection } from '../types';

// Encouraging messages for correct answers
const CORRECT_MESSAGES = [
  'Correct!',
  'Well done!',
  'Perfect!',
  'Great job!',
  'Excellent!',
  'You got it!',
  'Nice work!',
];

// Gentle messages for incorrect answers
const INCORRECT_MESSAGES = [
  "Not quite, but you're learning!",
  "Keep practicing!",
  "That's okay, you'll remember next time!",
  "Don't worry, learning takes time.",
];

function getRandomMessage(messages: string[]): string {
  return messages[Math.floor(Math.random() * messages.length)];
}

// Normalize answer for comparison
function normalizeAnswer(answer: string): string {
  return answer
    .toLowerCase()
    .trim()
    .replace(/^(der|die|das|ein|eine)\s+/i, '')
    .replace(/\s+/g, ' ');
}

function checkAnswer(userAnswer: string, correctAnswer: string): boolean {
  const normalizedUser = normalizeAnswer(userAnswer);
  const normalizedCorrect = normalizeAnswer(correctAnswer);

  if (normalizedUser === normalizedCorrect) return true;

  // Split by comma, slash, or "or" to get alternatives
  const alternatives = correctAnswer
    .split(/[,\/]|\s+or\s+/i)
    .map(a => normalizeAnswer(a))
    .filter(a => a.length > 0);

  return alternatives.some(alt => normalizedUser === alt);
}

interface PracticeCard {
  word: VocabularyWord;
  direction: TranslationDirection;
  prompt: string;
  correctAnswer: string;
}

function createPracticeCards(words: VocabularyWord[]): PracticeCard[] {
  const cards: PracticeCard[] = [];

  // Sort by review priority
  const sortedWords = sortByReviewPriority(words);

  sortedWords.forEach(word => {
    // Randomly choose direction for each word
    const direction: TranslationDirection = Math.random() > 0.5 ? 'sr-de' : 'de-sr';
    cards.push({
      word,
      direction,
      prompt: direction === 'sr-de' ? word.serbian : word.german,
      correctAnswer: direction === 'sr-de' ? word.german : word.serbian,
    });
  });

  return cards;
}

interface PracticeSessionProps {
  onComplete: () => void;
}

export function PracticeSession({ onComplete }: PracticeSessionProps) {
  const [cards, setCards] = useState<PracticeCard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [stats, setStats] = useState({ correct: 0, incorrect: 0 });
  const [sessionComplete, setSessionComplete] = useState(false);
  const [showExamples, setShowExamples] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  // Load due words and create practice cards
  useEffect(() => {
    const allWords = getAllWords();
    const dueWords = getWordsDueForReview(allWords);

    // If no words are due, use all words (for new users)
    const wordsToReview = dueWords.length > 0 ? dueWords : allWords;

    if (wordsToReview.length > 0) {
      const practiceCards = createPracticeCards(wordsToReview);
      setCards(practiceCards);
    }
  }, []);

  // Focus input on initial load
  useEffect(() => {
    if (cards.length > 0 && inputRef.current) {
      inputRef.current.focus();
    }
  }, [cards.length]);

  // Global keyboard handler for Enter to go next
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && hasSubmitted) {
        e.preventDefault();
        e.stopPropagation();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [hasSubmitted, currentIndex, cards.length, isCorrect]);

  const currentCard = cards[currentIndex];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCard || hasSubmitted) return;

    const isEmptyAnswer = !userAnswer.trim();
    const correct = isEmptyAnswer ? false : checkAnswer(userAnswer, currentCard.correctAnswer);

    setIsCorrect(correct);
    setHasSubmitted(true);
    setFeedbackMessage(
      correct
        ? getRandomMessage(CORRECT_MESSAGES)
        : isEmptyAnswer
          ? "Here's the answer:"
          : getRandomMessage(INCORRECT_MESSAGES)
    );

    setStats(prev => ({
      correct: prev.correct + (correct ? 1 : 0),
      incorrect: prev.incorrect + (correct ? 0 : 1),
    }));
  };

  const handleNext = () => {
    if (!currentCard) return;

    // Auto-determine quality: correct = "good", incorrect = "wrong"
    const quality: AnswerQuality = isCorrect ? 'good' : 'wrong';

    // Calculate new repetition data
    const newRepetition = calculateNextReview(currentCard.word.repetition, quality);

    // Update word in storage
    updateWord(currentCard.word.id, { repetition: newRepetition });

    // Move to next card or complete session
    if (currentIndex + 1 >= cards.length) {
      setSessionComplete(true);
    } else {
      setCurrentIndex(prev => prev + 1);
      setUserAnswer('');
      setHasSubmitted(false);
      setIsCorrect(false);
      setFeedbackMessage('');
      setShowExamples(false);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 10);
    }
  };

  // No words available
  if (cards.length === 0) {
    const allWords = getAllWords();
    if (allWords.length === 0) {
      return (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">No words to practice yet!</p>
          <p className="text-sm text-gray-400">Add some words first, then come back to practice.</p>
        </div>
      );
    } else {
      return (
        <div className="text-center py-12">
          <p className="text-2xl mb-2">🎉</p>
          <p className="text-gray-600 mb-4">All caught up!</p>
          <p className="text-sm text-gray-400">No words are due for review right now. Check back later!</p>
          <button
            onClick={onComplete}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors"
          >
            Back to Home
          </button>
        </div>
      );
    }
  }

  // Session complete
  if (sessionComplete) {
    const accuracy = Math.round((stats.correct / (stats.correct + stats.incorrect)) * 100);
    return (
      <div className="text-center py-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Session Complete!</h3>

        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-3xl font-bold text-green-600">{stats.correct}</p>
              <p className="text-sm text-gray-500">Correct</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-red-500">{stats.incorrect}</p>
              <p className="text-sm text-gray-500">Incorrect</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-blue-600">{accuracy}%</p>
              <p className="text-sm text-gray-500">Accuracy</p>
            </div>
          </div>
        </div>

        <p className="text-gray-600 mb-6">
          {accuracy >= 80
            ? "Excellent work! You're making great progress!"
            : accuracy >= 60
            ? "Good effort! Keep practicing to improve."
            : "Keep going! Practice makes perfect."}
        </p>

        <button
          onClick={onComplete}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  // Current card
  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
        <span>Card {currentIndex + 1} of {cards.length}</span>
        <span className="text-green-600">{stats.correct} correct</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
        />
      </div>

      {/* Direction Indicator */}
      <div className="text-center text-sm text-gray-500">
        {currentCard.direction === 'sr-de' ? (
          <span>Serbian → German</span>
        ) : (
          <span>German → Serbian</span>
        )}
      </div>

      {/* Prompt Card */}
      <div className="bg-blue-50 rounded-xl p-8 text-center">
        <p className="text-sm text-blue-600 mb-2">Translate this word:</p>
        <p className="text-3xl font-bold text-gray-900">{currentCard.prompt}</p>
        <p className="text-sm text-gray-400 mt-2">{currentCard.word.wordType}</p>

        {/* Show Examples Button */}
        {currentCard.word.examples.length > 0 && !showExamples && (
          <button
            type="button"
            onClick={() => setShowExamples(true)}
            className="mt-4 text-blue-600 hover:text-blue-800 text-sm"
          >
            Show {currentCard.word.examples.length} example{currentCard.word.examples.length !== 1 ? 's' : ''}
          </button>
        )}
      </div>

      {/* Examples Panel */}
      {showExamples && currentCard.word.examples.length > 0 && (
        <div className="bg-yellow-50 rounded-lg p-4 space-y-3">
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-yellow-800">Example sentences:</p>
            <button
              type="button"
              onClick={() => setShowExamples(false)}
              className="text-yellow-600 hover:text-yellow-800 text-xs"
            >
              Hide
            </button>
          </div>
          {currentCard.word.examples.map((example, index) => (
            <div key={example.id || index} className="bg-white rounded p-3 text-sm">
              <p className="font-medium text-gray-900">{example.serbian}</p>
              <p className="text-gray-600">{example.german}</p>
              {example.hint && (
                <p className="text-xs text-gray-400 mt-1">{example.hint}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Answer Form */}
      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          placeholder="Type your answer..."
          disabled={hasSubmitted}
          className={`w-full px-4 py-4 text-xl text-center border-2 rounded-lg focus:outline-none transition-colors ${
            hasSubmitted
              ? isCorrect
                ? 'border-green-500 bg-green-50'
                : 'border-red-500 bg-red-50'
              : 'border-gray-300 focus:border-blue-500'
          }`}
          autoComplete="off"
        />

        {!hasSubmitted && (
          <button
            type="submit"
            className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 rounded-lg transition-colors"
          >
            {userAnswer.trim() ? 'Check Answer' : 'Show Answer'}
          </button>
        )}
      </form>

      {/* Feedback */}
      {hasSubmitted && (
        <div className={`rounded-lg p-4 ${isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
          <p className={`font-medium text-lg ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
            {feedbackMessage}
          </p>
          {!isCorrect && (
            <p className="mt-2 text-gray-600">
              Correct answer: <span className="font-bold">{currentCard.correctAnswer}</span>
            </p>
          )}
        </div>
      )}

      {/* Next Button */}
      {hasSubmitted && (
        <button
          onClick={handleNext}
          className="w-full bg-gray-800 hover:bg-gray-900 text-white font-medium py-4 rounded-lg transition-colors"
        >
          {currentIndex + 1 >= cards.length ? 'See Results' : 'Next →'}
        </button>
      )}
    </div>
  );
}
