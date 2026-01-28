import { useState } from 'react';
import { addWord, generateId } from '../utils/storage';
import type { WordType, ExampleSentence } from '../types';

const WORD_TYPES: { value: WordType; label: string }[] = [
  { value: 'noun', label: 'Noun' },
  { value: 'verb', label: 'Verb' },
  { value: 'adjective', label: 'Adjective' },
  { value: 'adverb', label: 'Adverb' },
  { value: 'pronoun', label: 'Pronoun' },
  { value: 'preposition', label: 'Preposition' },
  { value: 'conjunction', label: 'Conjunction' },
  { value: 'interjection', label: 'Interjection' },
  { value: 'phrase', label: 'Phrase' },
];

interface ExampleInput {
  serbian: string;
  german: string;
  hint: string;
}

const emptyExample = (): ExampleInput => ({ serbian: '', german: '', hint: '' });

interface AddWordFormProps {
  onWordAdded: () => void;
}

export function AddWordForm({ onWordAdded }: AddWordFormProps) {
  const [serbian, setSerbian] = useState('');
  const [german, setGerman] = useState('');
  const [wordType, setWordType] = useState<WordType>('noun');
  const [notes, setNotes] = useState('');
  const [examples, setExamples] = useState<ExampleInput[]>([emptyExample()]);
  const [showExamples, setShowExamples] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const updateExample = (index: number, field: keyof ExampleInput, value: string) => {
    setExamples(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const addExampleField = () => {
    if (examples.length < 5) {
      setExamples(prev => [...prev, emptyExample()]);
    }
  };

  const removeExample = (index: number) => {
    if (examples.length > 1) {
      setExamples(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!serbian.trim()) {
      setErrorMessage('Please enter the Serbian word');
      return;
    }
    if (!german.trim()) {
      setErrorMessage('Please enter the German translation');
      return;
    }

    setIsSubmitting(true);

    try {
      // Convert example inputs to ExampleSentence format
      const validExamples: ExampleSentence[] = examples
        .filter(ex => ex.serbian.trim() && ex.german.trim())
        .map(ex => ({
          id: generateId(),
          serbian: ex.serbian.trim(),
          german: ex.german.trim(),
          hint: ex.hint.trim(),
          highlightedWord: serbian.trim(),
        }));

      addWord({
        serbian: serbian.trim(),
        german: german.trim(),
        wordType,
        notes: notes.trim() || undefined,
        examples: validExamples,
      });

      setSuccessMessage(`Added "${serbian.trim()}" with ${validExamples.length} example${validExamples.length !== 1 ? 's' : ''}!`);

      // Clear form
      setSerbian('');
      setGerman('');
      setNotes('');
      setExamples([emptyExample()]);
      setShowExamples(false);

      onWordAdded();
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrorMessage('Failed to save word. Please try again.');
      console.error('Error adding word:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Serbian Word Input */}
      <div>
        <label htmlFor="serbian" className="block text-sm font-medium text-gray-700 mb-1">
          Serbian (Latin script)
        </label>
        <input
          type="text"
          id="serbian"
          value={serbian}
          onChange={(e) => setSerbian(e.target.value)}
          placeholder="e.g., zdravo"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
          autoComplete="off"
          autoFocus
        />
      </div>

      {/* German Translation Input */}
      <div>
        <label htmlFor="german" className="block text-sm font-medium text-gray-700 mb-1">
          German translation
        </label>
        <input
          type="text"
          id="german"
          value={german}
          onChange={(e) => setGerman(e.target.value)}
          placeholder="e.g., Hallo"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
          autoComplete="off"
        />
      </div>

      {/* Word Type Select */}
      <div>
        <label htmlFor="wordType" className="block text-sm font-medium text-gray-700 mb-1">
          Word type
        </label>
        <select
          id="wordType"
          value={wordType}
          onChange={(e) => setWordType(e.target.value as WordType)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg bg-white"
        >
          {WORD_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      {/* Optional Notes */}
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
          Notes <span className="text-gray-400">(optional)</span>
        </label>
        <input
          type="text"
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g., informal greeting"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          autoComplete="off"
        />
      </div>

      {/* Example Sentences Toggle */}
      <div>
        <button
          type="button"
          onClick={() => setShowExamples(!showExamples)}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1"
        >
          {showExamples ? '− Hide' : '+ Add'} example sentences
          {examples.filter(ex => ex.serbian.trim()).length > 0 && !showExamples && (
            <span className="text-gray-400 ml-1">
              ({examples.filter(ex => ex.serbian.trim()).length} added)
            </span>
          )}
        </button>
      </div>

      {/* Example Sentences */}
      {showExamples && (
        <div className="space-y-4 bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600">
            Add example sentences to see how the word is used in context.
          </p>

          {examples.map((example, index) => (
            <div key={index} className="space-y-2 bg-white rounded-lg p-3 border border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-xs font-medium text-gray-500">Example {index + 1}</span>
                {examples.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeExample(index)}
                    className="text-red-500 hover:text-red-700 text-xs"
                  >
                    Remove
                  </button>
                )}
              </div>
              <input
                type="text"
                value={example.serbian}
                onChange={(e) => updateExample(index, 'serbian', e.target.value)}
                placeholder="Serbian sentence..."
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
              <input
                type="text"
                value={example.german}
                onChange={(e) => updateExample(index, 'german', e.target.value)}
                placeholder="German translation..."
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
              <input
                type="text"
                value={example.hint}
                onChange={(e) => updateExample(index, 'hint', e.target.value)}
                placeholder="Grammar hint (optional)..."
                className="w-full px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-600"
              />
            </div>
          ))}

          {examples.length < 5 && (
            <button
              type="button"
              onClick={addExampleField}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              + Add another example
            </button>
          )}
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg">
          {errorMessage}
        </div>
      )}

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-50 text-green-700 px-4 py-3 rounded-lg">
          {successMessage}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-medium py-4 px-6 rounded-lg transition-colors text-lg"
      >
        {isSubmitting ? 'Adding...' : 'Add Word'}
      </button>
    </form>
  );
}
