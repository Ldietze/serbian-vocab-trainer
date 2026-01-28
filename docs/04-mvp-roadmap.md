# MVP Roadmap & Feature Prioritization

## Product Vision
A focused Serbian-German vocabulary trainer that uses spaced repetition and rich contextual examples to help you have conversations with your mother-in-law.

---

## MVP Definition (Minimum Viable Product)

The MVP must deliver the **core learning loop** effectively:
1. Add words from real conversations
2. See words in multiple contexts
3. Practice with scientifically-backed repetition
4. Build intuition through patterns

**MVP Success Criteria:**
- Can add 10 new words in under 5 minutes
- Daily 15-minute practice session works smoothly
- Spaced repetition demonstrably works
- Interface is pleasant to use daily
- Can track which words need more practice

---

## Development Phases

### Phase 1: Foundation (Week 1)
**Goal:** Get the basic app structure and data model working

**Features:**
- [ ] Project setup (React app)
- [ ] Basic UI layout and navigation
- [ ] Data model for vocabulary words
- [ ] Local storage implementation
- [ ] Add single word manually (Serbian, German, word type)

**Deliverable:** Can add and view words in a simple list

**Time Estimate:** 5-8 hours with Claude Code

---

### Phase 2: Core Practice Loop (Week 2)
**Goal:** Make the fundamental learning experience work

**Features:**
- [ ] Translation practice interface
- [ ] Show one word at a time
- [ ] Accept user input
- [ ] Check answer (exact match for now)
- [ ] Show correct answer
- [ ] Basic feedback messages
- [ ] "Next word" button

**Deliverable:** Can practice translating words both directions

**Time Estimate:** 6-10 hours

---

### Phase 3: Spaced Repetition (Week 3)
**Goal:** Implement the #1 priority feature - smart repetition

**Features:**
- [ ] Track review history per word (dates, correct/incorrect)
- [ ] Calculate next review date based on performance
- [ ] Implement spaced repetition algorithm (SM-2 or similar)
- [ ] Show only "due" words in practice sessions
- [ ] Adjust intervals based on answer accuracy
- [ ] Mark words as easy/medium/hard

**Deliverable:** Words appear at scientifically optimal intervals

**Time Estimate:** 8-12 hours

---

### Phase 4: Example Sentences (Week 4)
**Goal:** Add #3 priority - contextual learning

**Features:**
- [ ] Store 5 example sentences per word
- [ ] Show highlighted word in each sentence
- [ ] Include German translation for each
- [ ] Add brief grammar hints
- [ ] Display examples when adding new word
- [ ] "View examples" button during practice

**Deliverable:** Rich context for every word

**Time Estimate:** 6-8 hours

---

### Phase 5: Sentence Import (Week 5)
**Goal:** Add #2 priority - quick word capture from real life

**Features:**
- [ ] "Import Sentence" interface
- [ ] Parse Serbian sentence into words
- [ ] Identify base forms (lemmatization)
- [ ] Categorize: new words, known words, function words
- [ ] Show preview before saving
- [ ] Bulk add selected words
- [ ] Store original sentence as context

**Deliverable:** Can quickly add multiple words from conversations

**Time Estimate:** 10-15 hours (most complex feature)

---

### Phase 6: Polish & Launch (Week 6)
**Goal:** Make it feel professional and complete

**Features:**
- [ ] Improve UI/UX (spacing, colors, typography)
- [ ] Add encouraging feedback messages
- [ ] Session summary after practice
- [ ] Progress indicators
- [ ] Fix bugs and edge cases
- [ ] Add keyboard shortcuts
- [ ] Basic help/instructions

**Deliverable:** MVP ready for daily use

**Time Estimate:** 6-10 hours

---

## Post-MVP Backlog (V1 Features)

**After MVP is working and you're using it daily:**

### V1.1: Enhanced Vocabulary Management
- View all vocabulary in sortable list
- Search and filter
- Edit existing words
- Delete words
- Show learning statistics per word

### V1.2: Better Practice Experience
- Session timer (15 minutes)
- Progress tracking (5/12 words)
- Review examples during practice without penalty
- Partial credit for close answers
- Pronunciation help (optional)

### V1.3: Progress Dashboard
- Total words learned
- Words due today
- Daily streak
- Overall accuracy rate
- Most difficult words

---

## Feature Prioritization Framework

### Must Have (MVP) ⭐⭐⭐
Essential for core learning loop:
- ✅ Add words manually
- ✅ Translation practice
- ✅ Spaced repetition algorithm
- ✅ Example sentences (5 per word)
- ✅ Sentence import
- ✅ Basic UI and navigation

### Should Have (V1) ⭐⭐
Improves experience significantly:
- View/manage vocabulary list
- Progress tracking
- Session summaries
- Better feedback
- Edit/delete words

### Could Have (V2) ⭐
Nice to have, but not essential:
- Statistics dashboard
- Export/import data
- Intensive practice mode
- Pronunciation audio
- Mobile responsive

### Won't Have (Now) ❌
Out of scope for this project:
- Multi-user support
- Cloud sync
- Social features
- Gamification (points, badges)
- Native mobile app
- Audio recording
- AI-generated sentences (use pre-written for MVP)

---

## Technical Implementation Notes

### MVP Tech Stack
- **Frontend:** React (hooks, functional components)
- **Styling:** Tailwind CSS (fast, clean design)
- **Storage:** localStorage (simple, no backend needed)
- **Deployment:** Static hosting (Netlify, Vercel, or GitHub Pages)

### Key Technical Decisions

**Spaced Repetition Algorithm:**
- Use SM-2 (SuperMemo 2) algorithm - proven and simple
- Intervals: 1 day → 3 days → 7 days → 14 days → 30 days → 60 days
- Adjust based on answer quality (easy/hard buttons)

**Example Sentences:**
- MVP: Manually create 5 sentences per word as you add them
- V2: Consider AI generation or pre-built sentence database

**Sentence Parsing:**
- Basic word splitting by spaces/punctuation
- No complex NLP needed initially
- Can improve with Serbian-specific lemmatization library later

**Data Model:**
```javascript
{
  id: "unique-id",
  serbian: "zdravo",
  german: "Hallo",
  wordType: "interjection",
  examples: [
    {
      serbian: "Zdravo! Kako si?",
      german: "Hallo! Wie geht's dir?",
      hint: "Casual greeting"
    },
    // ... 4 more
  ],
  repetition: {
    lastReview: "2025-01-27",
    nextReview: "2025-01-30",
    interval: 3,
    easeFactor: 2.5,
    correctCount: 2,
    incorrectCount: 1
  },
  createdAt: "2025-01-25"
}
```

---

## Development Approach

### Working with Claude Code
1. **Start each phase with a clear goal:** "Let's build the translation practice interface"
2. **Build incrementally:** One feature at a time, test before moving on
3. **Ask for explanations:** "Why did you structure the state this way?"
4. **Iterate on design:** "Can we make this button more prominent?"
5. **Reference docs:** "Check the user stories document for requirements"

### Testing Strategy
- Manually test each feature as you build it
- Add words and practice with them daily (dogfooding)
- Fix bugs immediately before moving to next phase
- Keep it simple - no automated testing for MVP

### Version Control
- Use Git from the start (Claude Code can help)
- Commit after each working feature
- Tag releases (v0.1-mvp, v0.2-examples, etc.)

---

## Timeline Estimate

**Total MVP Development Time:** 40-60 hours

**If working 2 hours/day:** 3-4 weeks  
**If working 5 hours/day:** 1.5-2 weeks  
**If working 10 hours/week:** 4-6 weeks

**Realistic timeline with learning:** 6-8 weeks

---

## Success Metrics for MVP

After completing MVP, you should be able to:
- ✅ Add 10 words in under 5 minutes
- ✅ Complete a 15-minute practice session daily
- ✅ See words at appropriate intervals (not too frequent, not forgotten)
- ✅ Import a sentence and extract 5-8 words
- ✅ View 5 contextual examples for each word
- ✅ Feel motivated to use it every day
- ✅ Notice vocabulary improvement in conversations

If these work well, the MVP is successful! 🎉

---

## Next Steps After MVP

1. **Use it daily for 2 weeks** - find pain points
2. **Collect feedback** (from yourself!)
3. **Prioritize V1 features** based on actual usage
4. **Consider sharing** with others learning Serbian
5. **Iterate based on real-world use**

Remember: A working MVP you use daily is better than a perfect app that never ships! 🚀
