import { useState } from 'react';
import { getAllWords, addWord } from '../utils/storage';
import type { WordType } from '../types';

// Common Serbian function words that usually don't need to be learned
const FUNCTION_WORDS = new Set([
  // Conjunctions
  'i', 'a', 'ali', 'ili', 'nego', 'da', 'jer', 'kad', 'kada', 'dok', 'ako', 'pa',
  // Prepositions
  'u', 'na', 'sa', 's', 'iz', 'od', 'do', 'za', 'po', 'o', 'prema', 'kroz', 'bez',
  'između', 'ispod', 'iznad', 'iza', 'ispred', 'pored', 'oko', 'pre', 'posle',
  // Auxiliary verbs
  'je', 'sam', 'si', 'smo', 'ste', 'su', 'biti', 'bio', 'bila', 'bilo', 'bili', 'bile',
  'ću', 'ćeš', 'će', 'ćemo', 'ćete',
  // Pronouns (basic forms - user might want to learn these)
  'ja', 'ti', 'on', 'ona', 'ono', 'mi', 'vi', 'oni', 'one',
  'me', 'te', 'ga', 'je', 'nas', 'vas', 'ih',
  'moj', 'tvoj', 'njegov', 'njen', 'naš', 'vaš', 'njihov',
  'ovaj', 'taj', 'onaj', 'ova', 'ta', 'ona', 'ovo', 'to', 'ono',
  'ko', 'šta', 'što', 'koji', 'koja', 'koje', 'čiji',
  // Particles & misc
  'ne', 'li', 'ba', 'već', 'još', 'samo', 'baš', 'čak', 'ni', 'niti',
  'se', 'sebe', 'sebi',
  // Numbers
  'jedan', 'jedna', 'jedno', 'dva', 'dve', 'tri', 'četiri', 'pet',
]);

interface ParsedWord {
  original: string;      // Original form from sentence
  normalized: string;    // Lowercase, cleaned
  category: 'new' | 'known' | 'function';
  selected: boolean;
}

function parseSentence(sentence: string, knownWords: Set<string>): ParsedWord[] {
  // Split by spaces and punctuation, keep non-empty
  const words = sentence
    .split(/[\s,.!?;:„""''"\-–—()[\]{}]+/)
    .filter(w => w.length > 0);

  const seen = new Set<string>();
  const parsed: ParsedWord[] = [];

  for (const word of words) {
    const normalized = word.toLowerCase();

    // Skip duplicates in the same sentence
    if (seen.has(normalized)) continue;
    seen.add(normalized);

    // Categorize
    let category: 'new' | 'known' | 'function';
    if (FUNCTION_WORDS.has(normalized)) {
      category = 'function';
    } else if (knownWords.has(normalized)) {
      category = 'known';
    } else {
      category = 'new';
    }

    parsed.push({
      original: word,
      normalized,
      category,
      selected: category === 'new', // Auto-select new words
    });
  }

  return parsed;
}

interface SentenceImportProps {
  onWordsAdded: () => void;
}

export function SentenceImport({ onWordsAdded }: SentenceImportProps) {
  const [sentence, setSentence] = useState('');
  const [parsedWords, setParsedWords] = useState<ParsedWord[]>([]);
  const [showParsed, setShowParsed] = useState(false);
  const [germanInputs, setGermanInputs] = useState<Record<string, string>>({});
  const [wordTypes, setWordTypes] = useState<Record<string, WordType>>({});
  const [successMessage, setSuccessMessage] = useState('');

  const handleParse = () => {
    if (!sentence.trim()) return;

    // Get existing words to check for known ones
    const existingWords = getAllWords();
    const knownWords = new Set(existingWords.map(w => w.serbian.toLowerCase()));

    const parsed = parseSentence(sentence, knownWords);
    setParsedWords(parsed);
    setShowParsed(true);

    // Initialize german inputs and word types for new words
    const inputs: Record<string, string> = {};
    const types: Record<string, WordType> = {};
    parsed.forEach(w => {
      if (w.category === 'new') {
        inputs[w.normalized] = '';
        types[w.normalized] = 'noun';
      }
    });
    setGermanInputs(inputs);
    setWordTypes(types);
  };

  const toggleWord = (normalized: string) => {
    setParsedWords(prev =>
      prev.map(w =>
        w.normalized === normalized ? { ...w, selected: !w.selected } : w
      )
    );
  };

  const handleSave = () => {
    const selectedWords = parsedWords.filter(w => w.selected && w.category === 'new');

    // Validate all selected words have German translations
    const missingTranslations = selectedWords.filter(w => !germanInputs[w.normalized]?.trim());
    if (missingTranslations.length > 0) {
      alert('Please enter German translations for all selected words.');
      return;
    }

    // Add each word
    selectedWords.forEach(word => {
      addWord({
        serbian: word.original,
        german: germanInputs[word.normalized].trim(),
        wordType: wordTypes[word.normalized] || 'noun',
        sourceContext: sentence.trim(),
        examples: [],
      });
    });

    setSuccessMessage(`Added ${selectedWords.length} word${selectedWords.length !== 1 ? 's' : ''} from the sentence!`);
    setSentence('');
    setParsedWords([]);
    setShowParsed(false);
    setGermanInputs({});
    setWordTypes({});
    onWordsAdded();

    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const newWords = parsedWords.filter(w => w.category === 'new');
  const knownWords = parsedWords.filter(w => w.category === 'known');
  const functionWords = parsedWords.filter(w => w.category === 'function');
  const selectedCount = parsedWords.filter(w => w.selected && w.category === 'new').length;

  return (
    <div className="space-y-4">
      {!showParsed ? (
        <>
          {/* Instructions */}
          <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
            <p className="font-medium mb-1">Paste a Serbian sentence</p>
            <p className="text-xs text-gray-500">
              The app will extract words and let you add the new ones to your vocabulary.
            </p>
          </div>

          {/* Sentence Input */}
          <textarea
            value={sentence}
            onChange={(e) => setSentence(e.target.value)}
            placeholder="e.g., Kako si? Ja sam dobro, hvala."
            className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
          />

          {/* Parse Button */}
          <button
            onClick={handleParse}
            disabled={!sentence.trim()}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-medium py-3 px-6 rounded-lg transition-colors"
          >
            Extract Words
          </button>
        </>
      ) : (
        <>
          {/* Original Sentence */}
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-blue-600 mb-1">Original sentence:</p>
            <p className="text-gray-800">{sentence}</p>
          </div>

          {/* New Words */}
          {newWords.length > 0 && (
            <div className="space-y-3">
              <p className="text-sm font-medium text-gray-700">
                New words ({newWords.length})
              </p>
              {newWords.map(word => (
                <div
                  key={word.normalized}
                  className={`border rounded-lg p-3 ${
                    word.selected ? 'border-green-300 bg-green-50' : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <input
                      type="checkbox"
                      checked={word.selected}
                      onChange={() => toggleWord(word.normalized)}
                      className="w-5 h-5 rounded"
                    />
                    <span className="font-medium text-lg">{word.original}</span>
                  </div>

                  {word.selected && (
                    <div className="ml-8 space-y-2">
                      <input
                        type="text"
                        value={germanInputs[word.normalized] || ''}
                        onChange={(e) =>
                          setGermanInputs(prev => ({
                            ...prev,
                            [word.normalized]: e.target.value,
                          }))
                        }
                        placeholder="German translation..."
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                      />
                      <select
                        value={wordTypes[word.normalized] || 'noun'}
                        onChange={(e) =>
                          setWordTypes(prev => ({
                            ...prev,
                            [word.normalized]: e.target.value as WordType,
                          }))
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white"
                      >
                        <option value="noun">Noun</option>
                        <option value="verb">Verb</option>
                        <option value="adjective">Adjective</option>
                        <option value="adverb">Adverb</option>
                        <option value="pronoun">Pronoun</option>
                        <option value="preposition">Preposition</option>
                        <option value="conjunction">Conjunction</option>
                        <option value="interjection">Interjection</option>
                        <option value="phrase">Phrase</option>
                      </select>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Known Words */}
          {knownWords.length > 0 && (
            <div className="text-sm text-gray-500">
              <p className="font-medium mb-1">Already known ({knownWords.length}):</p>
              <p>{knownWords.map(w => w.original).join(', ')}</p>
            </div>
          )}

          {/* Function Words */}
          {functionWords.length > 0 && (
            <div className="text-sm text-gray-400">
              <p className="font-medium mb-1">Function words ({functionWords.length}):</p>
              <p>{functionWords.map(w => w.original).join(', ')}</p>
            </div>
          )}

          {/* No new words message */}
          {newWords.length === 0 && (
            <div className="bg-green-50 text-green-700 p-4 rounded-lg text-center">
              Great! You already know all the words in this sentence.
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => {
                setShowParsed(false);
                setParsedWords([]);
              }}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-3 rounded-lg transition-colors"
            >
              Back
            </button>
            {newWords.length > 0 && (
              <button
                onClick={handleSave}
                disabled={selectedCount === 0}
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-medium py-3 rounded-lg transition-colors"
              >
                Add {selectedCount} Word{selectedCount !== 1 ? 's' : ''}
              </button>
            )}
          </div>
        </>
      )}

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-50 text-green-700 px-4 py-3 rounded-lg">
          {successMessage}
        </div>
      )}
    </div>
  );
}
