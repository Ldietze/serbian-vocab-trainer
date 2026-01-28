import { useState, useEffect } from 'react';
import { getAllWords, deleteWord } from './utils/storage';
import { getWordsDueForReview, formatInterval } from './utils/spacedRepetition';
import { AddWordForm } from './components/AddWordForm';
import { BatchAddForm } from './components/BatchAddForm';
import { SentenceImport } from './components/SentenceImport';
import { PracticeSession } from './components/PracticeSession';
import type { VocabularyWord } from './types';

// Simple page type for navigation
type Page = 'home' | 'add' | 'practice' | 'vocabulary';
type AddMode = 'single' | 'batch' | 'sentence';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [addMode, setAddMode] = useState<AddMode>('batch'); // Default to batch
  const [words, setWords] = useState<VocabularyWord[]>([]);

  // Load words on mount and when returning to home
  const refreshWords = () => {
    setWords(getAllWords());
  };

  useEffect(() => {
    refreshWords();
  }, []);

  // Get recently added words (last 5)
  const recentWords = [...words]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  // Calculate stats
  const dueWords = getWordsDueForReview(words);
  const masteredWords = words.filter(w => w.repetition.consecutiveCorrect >= 5);
  const learningWords = words.filter(w =>
    w.repetition.reviewCount > 0 && w.repetition.consecutiveCorrect < 5
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Serbian Vocab Trainer
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* HOME PAGE */}
        {currentPage === 'home' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            {words.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white rounded-lg shadow p-4 text-center">
                  <p className="text-2xl font-bold text-orange-600">{dueWords.length}</p>
                  <p className="text-xs text-gray-500">Due now</p>
                </div>
                <div className="bg-white rounded-lg shadow p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">{words.length}</p>
                  <p className="text-xs text-gray-500">Total words</p>
                </div>
                <div className="bg-white rounded-lg shadow p-4 text-center">
                  <p className="text-2xl font-bold text-yellow-600">{learningWords.length}</p>
                  <p className="text-xs text-gray-500">Learning</p>
                </div>
                <div className="bg-white rounded-lg shadow p-4 text-center">
                  <p className="text-2xl font-bold text-green-600">{masteredWords.length}</p>
                  <p className="text-xs text-gray-500">Mastered</p>
                </div>
              </div>
            ) : (
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <p className="text-blue-800 mb-2">
                  Welcome! Let's start building your vocabulary.
                </p>
                <button
                  onClick={() => setCurrentPage('add')}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Add your first words →
                </button>
              </div>
            )}

            {/* Action Buttons */}
            {words.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => setCurrentPage('practice')}
                  className={`font-medium py-4 px-6 rounded-lg transition-colors ${
                    dueWords.length > 0
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {dueWords.length > 0 ? `Practice (${dueWords.length} due)` : 'All caught up!'}
                </button>
                <button
                  onClick={() => setCurrentPage('add')}
                  className="bg-green-600 hover:bg-green-700 text-white font-medium py-4 px-6 rounded-lg transition-colors"
                >
                  Add Words
                </button>
              </div>
            )}

            {/* Recent Words */}
            {recentWords.length > 0 && (
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Recently Added
                </h3>
                <ul className="space-y-3">
                  {recentWords.map((word) => (
                    <li
                      key={word.id}
                      className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0"
                    >
                      <div>
                        <span className="font-medium text-gray-900">
                          {word.serbian}
                        </span>
                        <span className="text-gray-400 mx-2">→</span>
                        <span className="text-gray-600">{word.german}</span>
                      </div>
                      <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
                        {word.wordType}
                      </span>
                    </li>
                  ))}
                </ul>
                {words.length > 5 && (
                  <button
                    onClick={() => setCurrentPage('vocabulary')}
                    className="mt-4 text-blue-600 hover:text-blue-800 text-sm"
                  >
                    View all {words.length} words →
                  </button>
                )}
              </div>
            )}

          </div>
        )}

        {/* ADD WORD PAGE */}
        {currentPage === 'add' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-800">
                Add Words
              </h2>
              <button
                onClick={() => {
                  refreshWords();
                  setCurrentPage('home');
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            {/* Mode Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setAddMode('batch')}
                className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                  addMode === 'batch'
                    ? 'bg-white shadow text-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Batch
              </button>
              <button
                onClick={() => setAddMode('sentence')}
                className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                  addMode === 'sentence'
                    ? 'bg-white shadow text-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Sentence
              </button>
              <button
                onClick={() => setAddMode('single')}
                className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                  addMode === 'single'
                    ? 'bg-white shadow text-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Single
              </button>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              {addMode === 'single' && (
                <AddWordForm onWordAdded={refreshWords} />
              )}
              {addMode === 'batch' && (
                <BatchAddForm onWordsAdded={refreshWords} />
              )}
              {addMode === 'sentence' && (
                <SentenceImport onWordsAdded={refreshWords} />
              )}
            </div>
          </div>
        )}

        {/* PRACTICE PAGE */}
        {currentPage === 'practice' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-800">
                Practice Session
              </h2>
              <button
                onClick={() => {
                  refreshWords();
                  setCurrentPage('home');
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              {words.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600 mb-4">
                    Add some words first before practicing!
                  </p>
                  <button
                    onClick={() => setCurrentPage('add')}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Add your first word →
                  </button>
                </div>
              ) : (
                <PracticeSession
                  onComplete={() => {
                    refreshWords();
                    setCurrentPage('home');
                  }}
                />
              )}
            </div>
          </div>
        )}

        {/* VOCABULARY LIST PAGE */}
        {currentPage === 'vocabulary' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-800">
                All Vocabulary ({words.length})
              </h2>
              <button
                onClick={() => setCurrentPage('home')}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            {words.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-500">No words yet. Add some to get started!</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow divide-y divide-gray-100">
                {words
                  .sort((a, b) => a.serbian.localeCompare(b.serbian))
                  .map((word) => {
                    const accuracy = word.repetition.reviewCount > 0
                      ? Math.round((word.repetition.correctCount / word.repetition.reviewCount) * 100)
                      : null;
                    const isMastered = word.repetition.consecutiveCorrect >= 5;
                    const isNew = word.repetition.reviewCount === 0;

                    return (
                      <div key={word.id} className="p-4">
                        <div className="flex justify-between items-start gap-2">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-medium text-gray-900 text-lg">
                                {word.serbian}
                              </span>
                              <span className="text-gray-400">→</span>
                              <span className="text-gray-600 text-lg">
                                {word.german}
                              </span>
                              {isMastered && (
                                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                                  Mastered
                                </span>
                              )}
                              {isNew && (
                                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                                  New
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                              <span>{word.wordType}</span>
                              {accuracy !== null && (
                                <span>{accuracy}% accuracy</span>
                              )}
                              {word.repetition.reviewCount > 0 && (
                                <span>Next: {formatInterval(word.repetition.interval)}</span>
                              )}
                              {word.examples.length > 0 && (
                                <span className="text-blue-500">
                                  {word.examples.length} example{word.examples.length !== 1 ? 's' : ''}
                                </span>
                              )}
                            </div>
                            {word.notes && (
                              <p className="text-sm text-gray-400 mt-1">
                                {word.notes}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => {
                              if (confirm(`Delete "${word.serbian}"?`)) {
                                deleteWord(word.id);
                                refreshWords();
                              }
                            }}
                            className="text-gray-300 hover:text-red-500 p-1"
                            title="Delete word"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-around py-3">
            <button
              onClick={() => {
                refreshWords();
                setCurrentPage('home');
              }}
              className={`flex flex-col items-center px-4 py-1 ${
                currentPage === 'home' ? 'text-blue-600' : 'text-gray-500'
              }`}
            >
              <span className="text-xl">🏠</span>
              <span className="text-xs mt-1">Home</span>
            </button>
            <button
              onClick={() => setCurrentPage('add')}
              className={`flex flex-col items-center px-4 py-1 ${
                currentPage === 'add' ? 'text-blue-600' : 'text-gray-500'
              }`}
            >
              <span className="text-xl">➕</span>
              <span className="text-xs mt-1">Add</span>
            </button>
            <button
              onClick={() => setCurrentPage('practice')}
              className={`flex flex-col items-center px-4 py-1 ${
                currentPage === 'practice' ? 'text-blue-600' : 'text-gray-500'
              }`}
            >
              <span className="text-xl">📚</span>
              <span className="text-xs mt-1">Practice</span>
            </button>
            <button
              onClick={() => setCurrentPage('vocabulary')}
              className={`flex flex-col items-center px-4 py-1 ${
                currentPage === 'vocabulary' ? 'text-blue-600' : 'text-gray-500'
              }`}
            >
              <span className="text-xl">📋</span>
              <span className="text-xs mt-1">Words</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default App;
