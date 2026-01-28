# Serbian Vocabulary Trainer

A focused vocabulary learning app for learning Serbian (Latin script) through scientifically-backed spaced repetition and rich contextual examples.

---

## 🎯 Project Vision

**Goal:** Learn Serbian vocabulary to have conversations with my mother-in-law.

**Approach:** 
- Spaced repetition that actually works (SM-2 algorithm)
- 5 example sentences per word for intuitive grammar learning
- Quick sentence import to capture words from real conversations
- 15-minute daily practice sessions
- Clean, distraction-free interface

---

## 📚 Documentation

This project follows a complete product development workflow:

1. **[Problem Statement](01-problem-statement.md)** - Why this app exists and what problems it solves
2. **[User Persona](02-user-persona.md)** - Detailed profile of the target user (me!) and learning needs
3. **[User Stories](03-user-stories.md)** - Feature requirements written as user stories with acceptance criteria
4. **[MVP Roadmap](04-mvp-roadmap.md)** - Phased development plan with priorities and timeline
5. **[Wireframes](05-wireframes.md)** - Visual mockups of all key screens
6. **[Data Model](06-data-model.md)** - Technical specifications and data structures

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Claude Code CLI (for development)

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

---

## 🏗️ Project Structure

```
serbian-vocab-trainer/
├── docs/                    # Product documentation (you are here!)
│   ├── 01-problem-statement.md
│   ├── 02-user-persona.md
│   ├── 03-user-stories.md
│   ├── 04-mvp-roadmap.md
│   ├── 05-wireframes.md
│   ├── 06-data-model.md
│   └── README.md
├── src/                     # Application source code
│   ├── components/          # React components
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Utility functions (spaced repetition, storage)
│   ├── types/               # TypeScript type definitions
│   └── App.tsx              # Main application component
├── public/                  # Static assets
└── package.json
```

---

## 🎨 Core Features (MVP)

### ✅ Must Have
- [x] Add vocabulary words (Serbian, German, word type)
- [x] 5 example sentences per word with grammar hints
- [x] Translation practice (Serbian ↔ German)
- [x] Spaced repetition algorithm (SM-2)
- [x] Sentence import to extract vocabulary
- [x] Daily practice sessions (~15 minutes)
- [x] Encouraging feedback
- [x] Clean, minimal UI

### 📋 Should Have (V1)
- [ ] View all vocabulary in sortable list
- [ ] Search and filter words
- [ ] Track progress and statistics
- [ ] Edit existing words
- [ ] Session summaries

### 💡 Could Have (V2)
- [ ] Statistics dashboard
- [ ] Export/import vocabulary
- [ ] Intensive practice mode
- [ ] Mobile responsive design
- [ ] Dark mode

---

## 🧠 Learning Philosophy

### What This App Does
- **Spaced Repetition:** Uses proven SM-2 algorithm to optimize review intervals
- **Contextual Learning:** 5 diverse example sentences per word
- **Pattern Recognition:** Learn grammar implicitly through examples
- **Active Recall:** Translation practice in both directions
- **Real-World Focus:** Import words from actual conversations

### What This App Doesn't Do
- Explicit grammar teaching (I learn that elsewhere)
- Gamification (no points, streaks, or badges)
- Pronunciation training (I hear native speakers daily)
- Comprehensive Serbian course (just vocabulary building)

---

## 🛠️ Technology Stack

### MVP (Current)
- **Framework:** React 18 with TypeScript
- **Styling:** Tailwind CSS
- **Storage:** localStorage (browser-based)
- **Build Tool:** Vite
- **Development:** Claude Code for AI-assisted coding

### Future Enhancements
- **Backend:** Node.js + Express (for cloud sync)
- **Database:** PostgreSQL or MongoDB
- **Auth:** Simple email/password or OAuth
- **Deployment:** Vercel or Netlify

---

## 📊 Data Flow

```
1. Add Word
   → Store in localStorage
   → Initialize spaced repetition data

2. Daily Practice
   → Load words due for review
   → Present translation exercise
   → Collect user answer
   → Calculate next review date
   → Update word data

3. Sentence Import
   → Parse Serbian sentence
   → Extract individual words
   → Categorize (new/known/function)
   → Bulk add selected words
```

---

## 🧪 Development Workflow

### Using Claude Code

This project is developed using Claude Code, an AI-assisted coding tool. Here's how:

```bash
# Start Claude Code
claude-code

# Then interact naturally:
"Read the docs folder and implement the vocabulary storage system based on 
the data model specification"

"Create the translation practice component following the wireframes in 
docs/05-wireframes.md"

"Implement the SM-2 spaced repetition algorithm from docs/06-data-model.md"
```

### Development Phases

**Phase 1:** Foundation & basic data model (Week 1)  
**Phase 2:** Core practice loop (Week 2)  
**Phase 3:** Spaced repetition algorithm (Week 3)  
**Phase 4:** Example sentences feature (Week 4)  
**Phase 5:** Sentence import (Week 5)  
**Phase 6:** Polish & launch (Week 6)

See [MVP Roadmap](04-mvp-roadmap.md) for detailed breakdown.

---

## 📈 Success Metrics

### Short-term (1 month)
- [ ] Add 50-70 words from real conversations
- [ ] Complete daily 15-minute sessions consistently
- [ ] Begin recognizing patterns in word usage

### Medium-term (3 months)
- [ ] Build vocabulary of 150-200 well-retained words
- [ ] Understand 50%+ of everyday conversations
- [ ] Participate in simple conversations with mother-in-law

### Long-term (6+ months)
- [ ] Hold 5-10 minute conversations confidently
- [ ] Understand most family conversations
- [ ] Continue learning independently through immersion

---

## 🤝 Contributing

This is a personal learning project, but if you find it useful:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

All contributions should align with the product vision and user stories.

---

## 📝 License

MIT License - feel free to use this for your own language learning!

---

## 🙏 Acknowledgments

- **Inspiration:** Anki, Duolingo, and frustration with existing Serbian learning tools
- **Methodology:** SuperMemo spaced repetition research
- **Development:** Claude Code for AI-assisted development
- **Motivation:** My wonderful mother-in-law who speaks Serbian!

---

## 📧 Contact

Questions or suggestions? Open an issue on GitHub.

---

## 🗺️ Roadmap

### Current: MVP Development
Working through Phase 1-6 of the MVP roadmap.

### Next: V1 Enhancements
After MVP is stable and being used daily:
- Enhanced vocabulary management
- Better statistics and progress tracking
- Improved UI polish

### Future: V2 Features
- Cloud sync (optional)
- Mobile app
- Community features (share vocabulary lists)
- AI-powered example generation

---

**Last Updated:** January 27, 2025  
**Status:** In Development (MVP Phase 1)  
**Version:** 0.1.0-alpha
