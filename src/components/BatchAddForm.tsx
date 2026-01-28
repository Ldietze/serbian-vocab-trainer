import { useState } from 'react';
import { addWord } from '../utils/storage';
import type { WordType } from '../types';

interface ParsedWord {
  serbian: string;
  german: string;
  wordType: WordType;
  isValid: boolean;
  error?: string;
}

// Valid word types for validation
const VALID_WORD_TYPES: WordType[] = [
  'noun', 'verb', 'adjective', 'adverb', 'pronoun',
  'preposition', 'conjunction', 'interjection', 'phrase'
];

// Short aliases for faster typing
const WORD_TYPE_ALIASES: Record<string, WordType> = {
  n: 'noun',
  v: 'verb',
  adj: 'adjective',
  adv: 'adverb',
  pro: 'pronoun',
  prep: 'preposition',
  conj: 'conjunction',
  int: 'interjection',
  ph: 'phrase',
};

function parseWordType(input: string): WordType | null {
  const normalized = input.toLowerCase().trim();
  if (VALID_WORD_TYPES.includes(normalized as WordType)) {
    return normalized as WordType;
  }
  if (normalized in WORD_TYPE_ALIASES) {
    return WORD_TYPE_ALIASES[normalized];
  }
  return null;
}

function parseLine(line: string): ParsedWord {
  const trimmed = line.trim();
  if (!trimmed) {
    return { serbian: '', german: '', wordType: 'noun', isValid: false, error: 'Empty line' };
  }

  // Split by comma, semicolon, or tab
  const parts = trimmed.split(/[,;\t]+/).map(p => p.trim());

  if (parts.length < 2) {
    return {
      serbian: parts[0] || '',
      german: '',
      wordType: 'noun',
      isValid: false,
      error: 'Need at least: serbian, german'
    };
  }

  const serbian = parts[0];
  const german = parts[1];
  let wordType: WordType = 'noun'; // Default

  if (parts.length >= 3 && parts[2]) {
    const parsed = parseWordType(parts[2]);
    if (parsed) {
      wordType = parsed;
    } else {
      return {
        serbian,
        german,
        wordType: 'noun',
        isValid: false,
        error: `Unknown word type: "${parts[2]}"`
      };
    }
  }

  if (!serbian) {
    return { serbian, german, wordType, isValid: false, error: 'Missing Serbian word' };
  }
  if (!german) {
    return { serbian, german, wordType, isValid: false, error: 'Missing German translation' };
  }

  return { serbian, german, wordType, isValid: true };
}

interface BatchAddFormProps {
  onWordsAdded: () => void;
}

export function BatchAddForm({ onWordsAdded }: BatchAddFormProps) {
  const [input, setInput] = useState('');
  const [parsedWords, setParsedWords] = useState<ParsedWord[]>([]);
  const [showPreview, setShowPreview] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleParse = () => {
    const lines = input.split('\n').filter(line => line.trim());
    const parsed = lines.map(parseLine);
    setParsedWords(parsed);
    setShowPreview(true);
  };

  const handleSave = () => {
    const validWords = parsedWords.filter(w => w.isValid);

    validWords.forEach(word => {
      addWord({
        serbian: word.serbian,
        german: word.german,
        wordType: word.wordType,
        examples: [],
      });
    });

    setSuccessMessage(`Added ${validWords.length} words to your vocabulary!`);
    setInput('');
    setParsedWords([]);
    setShowPreview(false);
    onWordsAdded();

    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const validCount = parsedWords.filter(w => w.isValid).length;
  const invalidCount = parsedWords.filter(w => !w.isValid).length;

  return (
    <div className="space-y-4">
      {/* Instructions */}
      <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
        <p className="font-medium mb-2">Format: one word per line</p>
        <code className="block bg-white p-2 rounded text-xs mb-2">
          serbian, german, type<br />
          zdravo, Hallo, int<br />
          kuća, Haus, n<br />
          jesti, essen, v
        </code>
        <p className="text-xs text-gray-500">
          Type shortcuts: n=noun, v=verb, adj=adjective, adv=adverb, int=interjection, ph=phrase
        </p>
      </div>

      {!showPreview ? (
        <>
          {/* Text Input */}
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="zdravo, Hallo, int&#10;hvala, Danke, int&#10;kuća, Haus, n&#10;dobar, gut, adj"
            className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
          />

          {/* Parse Button */}
          <button
            onClick={handleParse}
            disabled={!input.trim()}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-medium py-3 px-6 rounded-lg transition-colors"
          >
            Preview Words
          </button>
        </>
      ) : (
        <>
          {/* Preview Table */}
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left">Serbian</th>
                  <th className="px-4 py-2 text-left">German</th>
                  <th className="px-4 py-2 text-left">Type</th>
                  <th className="px-4 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {parsedWords.map((word, index) => (
                  <tr key={index} className={word.isValid ? '' : 'bg-red-50'}>
                    <td className="px-4 py-2 font-medium">{word.serbian || '-'}</td>
                    <td className="px-4 py-2">{word.german || '-'}</td>
                    <td className="px-4 py-2 text-gray-500">{word.wordType}</td>
                    <td className="px-4 py-2">
                      {word.isValid ? (
                        <span className="text-green-600">✓</span>
                      ) : (
                        <span className="text-red-600 text-xs">{word.error}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className="flex justify-between items-center text-sm">
            <span>
              <span className="text-green-600 font-medium">{validCount} valid</span>
              {invalidCount > 0 && (
                <span className="text-red-600 ml-2">{invalidCount} invalid</span>
              )}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => setShowPreview(false)}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-3 px-6 rounded-lg transition-colors"
            >
              Edit
            </button>
            <button
              onClick={handleSave}
              disabled={validCount === 0}
              className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-medium py-3 px-6 rounded-lg transition-colors"
            >
              Add {validCount} Words
            </button>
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
