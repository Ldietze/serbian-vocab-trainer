# Wireframes & UI Mockups

## Design Principles

**Core Values:**
- 🎯 **Focus:** One task at a time, no distractions
- ⚡ **Speed:** Fast interactions, minimal clicks
- 🧘 **Calm:** Clean design, plenty of white space
- 💚 **Encouraging:** Positive feedback, no shame

**Visual Style:**
- Minimalist, modern design
- Large, readable fonts (Serbian and German need to be clear)
- Soft colors (avoid harsh reds for errors)
- Clear visual hierarchy
- Responsive layout (desktop-first, but clean on any size)

---

## Screen 1: Home Dashboard

**Purpose:** Starting point - shows progress and quick actions

```
┌─────────────────────────────────────────────────────────────┐
│  Serbian Vocabulary Trainer 🇷🇸                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Welcome back! Ready to practice?                          │
│                                                             │
│   ┌─────────────────────────────────────────────────┐     │
│   │  📚  Total Vocabulary: 47 words                  │     │
│   │  ✅  Words Mastered: 12                          │     │
│   │  📝  Due for Review: 8 words                     │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│   ┌─────────────────────────────────────────────────┐     │
│   │                                                  │     │
│   │       🎯  Start Daily Practice (8 words)         │     │
│   │                                                  │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│   ┌───────────────┐  ┌───────────────┐  ┌──────────────┐ │
│   │  ➕ Add Word   │  │  📥 Import     │  │  📖 View All  │ │
│   │               │  │  Sentence     │  │  Vocabulary  │ │
│   └───────────────┘  └───────────────┘  └──────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Key Elements:**
- Clear status summary (motivation)
- Prominent "Start Practice" button (primary action)
- Secondary actions below (add, import, browse)
- No clutter or distractions

---

## Screen 2: Practice Session - Question

**Purpose:** Active translation practice

```
┌─────────────────────────────────────────────────────────────┐
│  ← Back to Home                     Progress: [████░░] 4/8  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                                                             │
│   Translate to German:                                      │
│                                                             │
│                                                             │
│                    📝  zdravo                                │
│                                                             │
│                                                             │
│   Your answer:                                              │
│   ┌─────────────────────────────────────────────────┐     │
│   │                                                  │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│                                                             │
│   ┌─────────────────────────────────────────────────┐     │
│   │              Check Answer ✓                      │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│   💡 Need help? View examples                              │
│                                                             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Key Elements:**
- Clear direction (translate to/from)
- Large, readable word to translate
- Simple input field
- Prominent check button
- Optional help link (doesn't penalize)
- Progress indicator at top

---

## Screen 3: Practice Session - Feedback (Correct)

**Purpose:** Positive reinforcement

```
┌─────────────────────────────────────────────────────────────┐
│  ← Back to Home                     Progress: [████░░] 4/8  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                                                             │
│   Translate to German:                                      │
│                                                             │
│                                                             │
│                    📝  zdravo                                │
│                                                             │
│                                                             │
│   Your answer:  Hallo                                       │
│                                                             │
│   ┌─────────────────────────────────────────────────┐     │
│   │  ✅  Perfect! Great job!                          │     │
│   │                                                  │     │
│   │  Correct answer: Hallo                           │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│   ┌─────────────────────────────────────────────────┐     │
│   │              Continue →                          │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Key Elements:**
- Green checkmark (visual success)
- Encouraging message
- Shows their answer was correct
- Simple continue button

---

## Screen 4: Practice Session - Feedback (Incorrect)

**Purpose:** Gentle correction and learning

```
┌─────────────────────────────────────────────────────────────┐
│  ← Back to Home                     Progress: [████░░] 4/8  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                                                             │
│   Translate to German:                                      │
│                                                             │
│                                                             │
│                    📝  dobar dan                             │
│                                                             │
│                                                             │
│   Your answer:  guten tag                                   │
│                                                             │
│   ┌─────────────────────────────────────────────────┐     │
│   │  📚  Not quite - let's review:                    │     │
│   │                                                  │     │
│   │  Correct answer: Guten Tag                       │     │
│   │  (Capital T - it's a noun!)                      │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│   ┌─────────────────────────────────────────────────┐     │
│   │              Continue →                          │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Key Elements:**
- Book icon (learning, not failure)
- Gentle language ("not quite")
- Shows correct answer clearly
- Optional brief hint
- No negative language or red colors

---

## Screen 5: Session Complete

**Purpose:** Celebrate progress and show stats

```
┌─────────────────────────────────────────────────────────────┐
│  Serbian Vocabulary Trainer 🇷🇸                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                                                             │
│              🎉  Great work today!                           │
│                                                             │
│                                                             │
│   ┌─────────────────────────────────────────────────┐     │
│   │  Session Summary                                 │     │
│   │                                                  │     │
│   │  ✅  Correct: 6                                   │     │
│   │  📚  Reviewed: 2                                  │     │
│   │  📊  Accuracy: 75%                                │     │
│   │                                                  │     │
│   │  Next review: 5 words due tomorrow               │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│                                                             │
│   ┌───────────────┐  ┌───────────────┐                    │
│   │  ➕ Add Words  │  │  🏠 Home      │                    │
│   └───────────────┘  └───────────────┘                    │
│                                                             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Key Elements:**
- Celebration (emoji, positive message)
- Simple stats (not overwhelming)
- Clear next steps
- Options to continue learning or return home

---

## Screen 6: Add Single Word

**Purpose:** Quick vocabulary entry

```
┌─────────────────────────────────────────────────────────────┐
│  ← Back                          Add New Word               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Serbian Word (Latin script)                               │
│   ┌─────────────────────────────────────────────────┐     │
│   │  zdravo                                          │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│   German Translation                                        │
│   ┌─────────────────────────────────────────────────┐     │
│   │  Hallo                                           │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│   Word Type                                                 │
│   ┌─────────────────────────────────────────────────┐     │
│   │  Interjection                            ▼      │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│   Example Sentences (optional - add now or later)          │
│   ┌─────────────────────────────────────────────────┐     │
│   │  1. Zdravo! Kako si?                             │     │
│   │     → Hallo! Wie geht's?                         │     │
│   │                                                  │     │
│   │  + Add more examples                             │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│   ┌─────────────────┐  ┌─────────────────┐               │
│   │  Save Word ✓    │  │  Cancel         │               │
│   └─────────────────┘  └─────────────────┘               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Key Elements:**
- Clear labels for each field
- Dropdown for word type (prevents typos)
- Optional examples (can add later)
- Simple save/cancel actions
- Fast workflow (under 30 seconds)

---

## Screen 7: Import Sentence

**Purpose:** Quick batch word addition from real conversations

```
┌─────────────────────────────────────────────────────────────┐
│  ← Back                     Import from Sentence            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Paste a Serbian sentence to extract vocabulary:           │
│                                                             │
│   ┌─────────────────────────────────────────────────┐     │
│   │  Moja majka pravi ukusnu pitu svake nedelje.    │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│   ┌─────────────────────────────────────────────────┐     │
│   │              Analyze Sentence                    │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│   ─────────────────────────────────────────────────────    │
│                                                             │
│   Found Words:                                              │
│                                                             │
│   ✅ New Words (will be added):                             │
│   • majka (noun) → mother                                   │
│   • praviti (verb) → to make                                │
│   • ukusan (adj) → delicious                                │
│   • pita (noun) → pie                                       │
│   • nedelja (noun) → Sunday                                 │
│                                                             │
│   ⚪ Already Known:                                          │
│   • moja → my                                               │
│   • svaki → every                                           │
│                                                             │
│   🔹 Function Words (skipped):                              │
│   • i, je, u, na...                                         │
│                                                             │
│   ┌─────────────────┐  ┌─────────────────┐               │
│   │  Add 5 Words ✓  │  │  Cancel         │               │
│   └─────────────────┘  └─────────────────┘               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Key Elements:**
- Large text input for sentence
- Clear categorization (new/known/function)
- Checkboxes to select which words to add
- Shows count of words to be added
- Simple confirm/cancel actions
- Original sentence stored for context

---

## Screen 8: View Examples (During Practice)

**Purpose:** Show context without penalty

```
┌─────────────────────────────────────────────────────────────┐
│  ← Back to Practice                                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Example Sentences for: zdravo                             │
│                                                             │
│   1. **Zdravo**! Kako si?                                   │
│      → Hallo! Wie geht's dir?                               │
│      💡 Casual greeting                                     │
│                                                             │
│   2. **Zdravo**, moja ljubavi!                              │
│      → Hallo, meine Liebe!                                  │
│      💡 Greeting with affection                             │
│                                                             │
│   3. Ona mi je rekla "**zdravo**" i nasmejala se.          │
│      → Sie sagte mir "Hallo" und lächelte.                  │
│      💡 Past tense, reported speech                         │
│                                                             │
│   4. Uvek kažem "**zdravo**" kad uđem u sobu.              │
│      → Ich sage immer "Hallo", wenn ich den Raum betrete.   │
│      💡 Present tense, habitual action                      │
│                                                             │
│   5. **Zdravo** svima!                                      │
│      → Hallo zusammen!                                      │
│      💡 Greeting multiple people                            │
│                                                             │
│   ┌─────────────────────────────────────────────────┐     │
│   │              Back to Practice                    │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Key Elements:**
- Word highlighted in each sentence
- German translation for each
- Brief, clear grammar hint (no jargon)
- Different contexts (tenses, situations)
- Easy return to practice

---

## Screen 9: Vocabulary List

**Purpose:** Browse and manage all words

```
┌─────────────────────────────────────────────────────────────┐
│  ← Home                     My Vocabulary (47 words)        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Search: [____________]    Sort by: [Recently Added ▼]    │
│                                                             │
│   ┌─────────────────────────────────────────────────┐     │
│   │  📗  zdravo → Hallo                 (Interjection) │     │
│   │      Last reviewed: Today                        │     │
│   │      Next review: In 3 days                      │     │
│   │      Status: ⭐ Easy                              │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│   ┌─────────────────────────────────────────────────┐     │
│   │  📙  dobar dan → Guten Tag              (Phrase)  │     │
│   │      Last reviewed: Yesterday                    │     │
│   │      Next review: In 2 days                      │     │
│   │      Status: 📚 Medium                            │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│   ┌─────────────────────────────────────────────────┐     │
│   │  📕  hvala → Danke                  (Interjection) │     │
│   │      Last reviewed: 3 days ago                   │     │
│   │      Next review: Today                          │     │
│   │      Status: ❗ Needs practice                    │     │
│   └─────────────────────────────────────────────────┘     │
│                                                             │
│   ... (more words) ...                                      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Key Elements:**
- Search and sort options
- Color-coded by difficulty
- Shows review schedule
- Quick status at a glance
- Can click to see details/examples

---

## Color Palette

```
Primary:     #4A90E2 (Calm blue)
Success:     #7ED321 (Soft green)
Warning:     #F5A623 (Warm orange)
Background:  #F8F9FA (Light gray)
Text:        #2C3E50 (Dark blue-gray)
Accent:      #9013FE (Purple for highlights)
```

**Usage:**
- Primary: Buttons, links
- Success: Correct answers, positive feedback
- Warning: Due words, gentle alerts
- Background: Page background
- Text: Main content
- Accent: Special highlights, progress indicators

---

## Typography

**Font:** Inter or similar modern sans-serif

**Sizes:**
- Page title: 32px
- Section headers: 24px
- Word display: 48px (large for readability)
- Body text: 16px
- Small text: 14px

**Serbian & German:** Ensure clear distinction (maybe slight style difference)

---

## Interaction Patterns

### Buttons
- Primary: Filled, prominent
- Secondary: Outlined
- Hover: Slight lift/shadow
- Click: Brief scale animation

### Forms
- Large input fields
- Clear labels above inputs
- Inline validation
- Enter key submits

### Navigation
- Always show "Back" or "Home"
- Breadcrumbs for complex flows
- Keyboard shortcuts (Escape = back, Enter = submit)

### Feedback
- Immediate (< 100ms)
- Visual (color, icon)
- Textual (encouraging message)
- Brief (no long pauses)

---

## Accessibility Notes

- High contrast text
- Keyboard navigation throughout
- Focus indicators on all interactive elements
- ARIA labels for screen readers
- No time-limited interactions
- Works without JavaScript for core features (progressive enhancement)

---

## Responsive Considerations

While desktop-first, ensure basic responsiveness:
- Stack buttons vertically on small screens
- Scale font sizes appropriately
- Touch-friendly targets (44x44px minimum)
- Works well on tablets

---

These wireframes provide a clear visual guide for development. Each screen focuses on a single task with minimal distraction, supporting the learning experience rather than complicating it.
