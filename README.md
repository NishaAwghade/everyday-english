# Everyday English

**Learn • Practise • Grow**

Everyday English is a complete, responsive, production-ready English learning platform built with React, Vite, TypeScript, Tailwind CSS, and Supabase (PostgreSQL, Authentication, and Row Level Security).

## Features

- **Open Curriculum Exploration**: Visitors can explore every lesson, vocabulary entry, reading passage, listening track, and quiz without signing up.
- **Structured Levels (A1–C2)**: Progressive learning paths from Complete Beginner (A1) to Proficient (C2).
- **Vocabulary Builder**: Word meanings, IPA and plain pronunciation, browser speech playback, synonyms, antonyms, examples, usage notes, search, category/level filters, and saved word lists.
- **Systematic Grammar (19 Topics)**: Parts of speech through advanced clauses and inversion — every lesson includes simple explanations, rules, natural examples, common mistakes, and interactive practice checks.
- **Speaking, Reading, Writing & Listening**:
  - 10 real-life speaking dialogues with audio playback and shadowing prompts
  - Graded reading passages and short stories with glossaries and comprehension questions
  - 9 writing guides (sentences, paragraphs, descriptive writing, emails, formal/informal letters, applications, essays, professional communication) with templates, models, and a practice draft box
  - Listening comprehension tracks with adjustable playback speed (0.75x / 1.0x / 1.15x) and dictation exercises
- **Interactive Practice & Quizzes**: Multiple choice, fill-in-the-blank, matching pairs, sentence correction, error identification, reading comprehension, vocabulary tests, and grammar tests with instant explanations and score tracking.
- **Daily Learning**: Word of the day, sentence of the day, grammar tip, daily challenge, and mini quiz.
- **Optional User Accounts & Progress**: Registration, login, password reset, profile editing, saved words, bookmarked lessons, learning streak, and quiz attempt history.
- **Role-Protected Admin CMS**: Manage lessons, vocabulary, quiz questions, and CEFR levels, enforced by PostgreSQL Row Level Security.

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, React Router, Lucide Icons
- **Backend & Database**: Supabase (PostgreSQL, Auth, RLS)
- **Testing**: Vitest & React Testing Library
- **Hosting**: Vercel (frontend) + Supabase (backend) + GitHub (source control)

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and add your Supabase project URL and anonymous key:
   ```bash
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Run verification checks:
   ```bash
   npm run typecheck
   npm test
   npm run build
   ```

## Documentation

See [docs/DEPLOYMENT_AND_OPERATIONS.md](docs/DEPLOYMENT_AND_OPERATIONS.md) for:
- Environment variable setup guide
- Supabase schema, RLS, and seed data setup
- Promoting an administrator safely
- Database backup & recovery instructions
- Vercel and GitHub deployment steps
- Guide for adding future lessons, vocabulary, and quiz questions

## Website Link
https://everyday-english-three.vercel.app/
