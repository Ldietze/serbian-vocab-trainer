# User Stories

## Epic 1: Vocabulary Management

### US-1.1: Add Individual Vocabulary Words
**As a learner**, I want to quickly add new Serbian words with their German translations, so that I can build my personal vocabulary database.

**Acceptance Criteria:**
- [ ] Can enter Serbian word (Latin script)
- [ ] Can enter German translation
- [ ] Can select word type (noun, verb, adjective, adverb, etc.)
- [ ] Word is saved to my vocabulary list
- [ ] Takes less than 30 seconds to add a word
- [ ] Interface is clean and distraction-free

**Priority:** HIGH (MVP)

---

### US-1.2: Automatic Example Sentence Generation
**As a learner**, I want to see 5 different example sentences for each new word, so that I understand how to use it in different contexts.

**Acceptance Criteria:**
- [ ] System provides exactly 5 example sentences per word
- [ ] Each sentence shows word in different context (tenses, cases, situations)
- [ ] Target word is visually highlighted in each sentence
- [ ] Each sentence includes German translation
- [ ] Each sentence has brief grammar explanation (no jargon)
- [ ] Examples cover common, everyday usage

**Priority:** HIGH (MVP)

---

### US-1.3: View All Vocabulary
**As a learner**, I want to see all my saved vocabulary words in a list, so that I can review what I've learned.

**Acceptance Criteria:**
- [ ] Can see list of all vocabulary words
- [ ] Shows Serbian word, German translation, and word type
- [ ] Can sort by date added, alphabetically, or by difficulty
- [ ] Can search/filter vocabulary
- [ ] Shows learning statistics (times reviewed, success rate)

**Priority:** MEDIUM (V1)

---

### US-1.4: Import Words from Sentences
**As a learner**, I want to paste a Serbian sentence and automatically extract vocabulary words, so that I can quickly add words from real conversations.

**Acceptance Criteria:**
- [ ] Can paste or type a complete Serbian sentence
- [ ] System identifies individual words and their base forms
- [ ] Distinguishes between learning-relevant words and function words
- [ ] Shows preview: new words, known words, function words
- [ ] Can select which words to save
- [ ] Automatically saves new relevant vocabulary
- [ ] Original sentence is saved as context

**Priority:** HIGH (MVP)

---

## Epic 2: Practice & Learning

### US-2.1: Daily Translation Practice
**As a learner**, I want to practice translating words in both directions (Serbian→German and German→Serbian), so that I develop active recall skills.

**Acceptance Criteria:**
- [ ] System presents one word at a time
- [ ] Alternates between Serbian→German and German→Serbian
- [ ] Can type my answer
- [ ] Shows whether answer is correct or incorrect
- [ ] Shows correct answer if I'm wrong
- [ ] Gives immediate, encouraging feedback
- [ ] Can skip to next word after reviewing answer

**Priority:** HIGH (MVP)

---

### US-2.2: Start Daily Training Session
**As a learner**, I want to start a focused 15-minute practice session, so that I can efficiently review vocabulary.

**Acceptance Criteria:**
- [ ] Can start session with one click
- [ ] Session focuses on words due for review
- [ ] Shows progress (e.g., "5/12 words completed")
- [ ] Session ends after ~15 minutes or when all due words reviewed
- [ ] Shows summary at end (words reviewed, accuracy rate)

**Priority:** HIGH (MVP)

---

### US-2.3: View Example Sentences During Practice
**As a learner**, I want to see example sentences for a word during practice, so that I can understand context if I'm unsure.

**Acceptance Criteria:**
- [ ] Can click "Show Examples" during practice
- [ ] Shows the 5 example sentences for current word
- [ ] Doesn't count as incorrect answer
- [ ] Can return to practice after reviewing examples

**Priority:** MEDIUM (V1)

---

## Epic 3: Spaced Repetition System

### US-3.1: Adaptive Spaced Repetition
**As a learner**, I want words to reappear at scientifically optimal intervals based on my performance, so that I efficiently move vocabulary into long-term memory.

**Acceptance Criteria:**
- [ ] New words appear more frequently
- [ ] Correct answers increase review interval (e.g., 1 day → 3 days → 7 days → 14 days)
- [ ] Incorrect answers reset or shorten interval
- [ ] Algorithm is based on proven spaced repetition science (e.g., SuperMemo, Anki)
- [ ] Words I struggle with appear more often
- [ ] Words I know well appear less often

**Priority:** HIGH (MVP)

---

### US-3.2: Track Learning Progress
**As a learner**, I want to see which words I know well and which I struggle with, so that I can focus my efforts.

**Acceptance Criteria:**
- [ ] Each word has difficulty rating (easy/medium/hard)
- [ ] Tracks correct vs incorrect attempts
- [ ] Tracks last review date and next review date
- [ ] Can filter vocabulary by difficulty
- [ ] Dashboard shows overall progress statistics

**Priority:** MEDIUM (V1)

---

## Epic 4: User Experience

### US-4.1: Encouraging Feedback
**As a learner**, I want to receive positive, encouraging feedback after each answer, so that I stay motivated.

**Acceptance Criteria:**
- [ ] Correct answers get positive reinforcement
- [ ] Incorrect answers are gentle and constructive
- [ ] No shame or negative language
- [ ] Feedback is immediate (no delay)
- [ ] Tone is supportive and calm

**Priority:** HIGH (MVP)

---

### US-4.2: Clean, Distraction-Free Interface
**As a learner**, I want a simple, beautiful interface without clutter, so that I can focus on learning.

**Acceptance Criteria:**
- [ ] Minimal design with plenty of white space
- [ ] Clear typography (easy to read Serbian and German)
- [ ] No unnecessary animations or distractions
- [ ] Fast loading and responsive
- [ ] Works well on laptop/desktop

**Priority:** HIGH (MVP)

---

### US-4.3: Quick Navigation
**As a learner**, I want to quickly switch between adding words, practicing, and viewing my vocabulary, so that the app doesn't slow me down.

**Acceptance Criteria:**
- [ ] Clear navigation menu
- [ ] Can return to home/dashboard from anywhere
- [ ] No more than 2 clicks to reach any feature
- [ ] Keyboard shortcuts for common actions

**Priority:** MEDIUM (V1)

---

## Epic 5: Advanced Features (Future)

### US-5.1: Intensive Practice Mode
**As a learner**, I want to occasionally do more intensive practice with grammar exercises and sentence construction, so that I can deepen my understanding.

**Acceptance Criteria:**
- [ ] Only available when explicitly requested
- [ ] Includes fill-in-the-blank exercises
- [ ] Includes sentence construction
- [ ] Focuses on grammar patterns

**Priority:** LOW (V2)

---

### US-5.2: Export/Import Vocabulary
**As a learner**, I want to export my vocabulary to backup or share, so that I don't lose my progress.

**Acceptance Criteria:**
- [ ] Can export to CSV or JSON
- [ ] Can import from CSV or JSON
- [ ] Preserves all data (words, translations, progress)

**Priority:** LOW (V2)

---

### US-5.3: Statistics Dashboard
**As a learner**, I want to see detailed statistics about my learning, so that I can track my progress over time.

**Acceptance Criteria:**
- [ ] Shows total words learned
- [ ] Shows daily/weekly/monthly activity
- [ ] Shows accuracy rate trends
- [ ] Shows which word types I know best
- [ ] Visual charts and graphs

**Priority:** LOW (V2)

---

## Story Mapping

### MVP (First Working Version)
- US-1.1: Add Individual Words
- US-1.4: Import from Sentences
- US-1.2: Example Sentences
- US-2.1: Translation Practice
- US-2.2: Daily Training Session
- US-3.1: Spaced Repetition
- US-4.1: Encouraging Feedback
- US-4.2: Clean Interface

### V1 (Enhanced Experience)
- US-1.3: View All Vocabulary
- US-2.3: View Examples During Practice
- US-3.2: Track Progress
- US-4.3: Quick Navigation

### V2 (Advanced Features)
- US-5.1: Intensive Practice Mode
- US-5.2: Export/Import
- US-5.3: Statistics Dashboard
