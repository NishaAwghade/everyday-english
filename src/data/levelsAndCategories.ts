import type { Category, LearningLevel } from '../types/database';

export const SEED_LEVELS: LearningLevel[] = [
  {
    id: 'lvl-a1',
    code: 'A1',
    name: 'Beginner',
    description:
      'Start from zero. Learn essential greetings, everyday words, basic sentence building, and simple present tense.',
    target_audience: 'Complete beginners and first-time English learners',
    sort_order: 1,
  },
  {
    id: 'lvl-a2',
    code: 'A2',
    name: 'Elementary',
    description:
      'Build everyday confidence. Describe daily routines, past events, shopping, travel needs, and short personal messages.',
    target_audience: 'Learners with basic words ready to form natural sentences',
    sort_order: 2,
  },
  {
    id: 'lvl-b1',
    code: 'B1',
    name: 'Intermediate',
    description:
      'Handle work, study, and social situations independently. Master tenses, modal verbs, opinions, and connected paragraphs.',
    target_audience: 'Students, travellers, and everyday workplace communicators',
    sort_order: 3,
  },
  {
    id: 'lvl-b2',
    code: 'B2',
    name: 'Upper Intermediate',
    description:
      'Communicate fluently and persuasively. Learn conditionals, passive voice, formal emails, and nuanced reading comprehension.',
    target_audience: 'Working professionals and interview candidates',
    sort_order: 4,
  },
  {
    id: 'lvl-c1',
    code: 'C1',
    name: 'Advanced',
    description:
      'Refine precision, tone, and complex structure. Analyse sophisticated texts, write structured essays, and speak with authority.',
    target_audience: 'Advanced professionals, university students, and leaders',
    sort_order: 5,
  },
  {
    id: 'lvl-c2',
    code: 'C2',
    name: 'Proficient',
    description:
      'Achieve near-native mastery of subtle idioms, rhetorical inversion, formal correspondence, and critical synthesis.',
    target_audience: 'Mastery-level speakers seeking stylistic nuance and precision',
    sort_order: 6,
  },
];

export const SEED_CATEGORIES: Category[] = [
  {
    id: 'cat-vocabulary',
    slug: 'vocabulary',
    name: 'Vocabulary',
    description: 'Practical words, pronunciation guides, synonyms, and real-life usage.',
    icon_name: 'BookMarked',
    sort_order: 1,
  },
  {
    id: 'cat-grammar',
    slug: 'grammar',
    name: 'Grammar',
    description: 'Clear, step-by-step grammar rules from parts of speech to advanced clauses.',
    icon_name: 'Layers',
    sort_order: 2,
  },
  {
    id: 'cat-speaking',
    slug: 'speaking',
    name: 'Speaking',
    description: 'Natural dialogues for daily life, workplaces, interviews, and travel.',
    icon_name: 'MessageSquare',
    sort_order: 3,
  },
  {
    id: 'cat-reading',
    slug: 'reading',
    name: 'Reading',
    description: 'Graded passages, short stories, and comprehension with word notes.',
    icon_name: 'BookOpen',
    sort_order: 4,
  },
  {
    id: 'cat-writing',
    slug: 'writing',
    name: 'Writing',
    description: 'Sentences, paragraphs, emails, formal letters, applications, and essays.',
    icon_name: 'PenLine',
    sort_order: 5,
  },
  {
    id: 'cat-listening',
    slug: 'listening',
    name: 'Listening',
    description: 'Audio dialogues, dictation exercises, and listening comprehension checks.',
    icon_name: 'Headphones',
    sort_order: 6,
  },
];
