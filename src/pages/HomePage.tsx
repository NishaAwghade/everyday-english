import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Compass,
  Headphones,
  Layers,
  MessageSquare,
  PenLine,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { LessonCard } from '../components/LessonCard';
import {
  fetchCategories,
  fetchDailyLearning,
  fetchLessons,
} from '../services/dataService';
import type { Category, Lesson, VocabularyItem } from '../types/database';
import { isSpeechSupported, speakText } from '../utils/speech';

const CATEGORY_ICONS: Record<string, typeof BookOpen> = {
  vocabulary: BookMarked,
  grammar: Layers,
  speaking: MessageSquare,
  reading: BookOpen,
  writing: PenLine,
  listening: Headphones,
};

const FAQS = [
  {
    q: 'Do I need to create an account before I start learning?',
    a: 'No. Every lesson, vocabulary card, reading passage, listening exercise, and practice quiz is open to explore without signing up. Creating a free account is completely optional and lets you save words, bookmark lessons, and track your quiz scores and streak.',
  },
  {
    q: 'Is Everyday English suitable for complete beginners?',
    a: 'Yes. Start at level A1 (Beginner) to learn basic greetings, parts of speech, everyday nouns, and simple present-tense sentences using plain, easy-to-follow explanations.',
  },
  {
    q: 'Can working professionals use Everyday English for interviews and emails?',
    a: 'Yes. Our B1–C2 Speaking and Writing tracks include dedicated lessons on workplace meetings, phone etiquette, job interview answers using the STAR framework, cover letters, and clear professional emails.',
  },
  {
    q: 'How should I study each day for steady improvement?',
    a: 'Ten to fifteen focused minutes each day is better than studying once a week. Visit Daily Learning for a new word, sentence, grammar tip, and mini quiz, then complete one short lesson.',
  },
];

export function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [dailyWord, setDailyWord] = useState<VocabularyItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    fetchCategories().then(setCategories);
    fetchLessons().then(setLessons);
    fetchDailyLearning().then((d) => setDailyWord(d.dailyWord));
  }, []);

  const featuredLessons = lessons.filter((l) => l.is_featured).slice(0, 6);
  const beginnerCount = lessons.filter((l) => l.level_code === 'A1' || l.level_code === 'A2').length;
  const intermediateCount = lessons.filter((l) => l.level_code === 'B1' || l.level_code === 'B2').length;
  const advancedCount = lessons.filter((l) => l.level_code === 'C1' || l.level_code === 'C2').length;

  return (
    <>
      <PageMeta
        title="Learn • Practise • Grow"
        description="Everyday English is a calm, practical English learning platform for beginners to advanced learners."
      />

      {/* Welcome Hero */}
      <section className="border-b border-ivory-300 bg-ivory-50 py-14 sm:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-md border border-sage-200 bg-sage-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sage-700">
              Learn • Practise • Grow
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-forest-900 sm:text-5xl">
              Clear, practical English for real life, study, and work.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-forest-700 sm:text-lg">
              Everyday English teaches vocabulary, grammar, speaking, reading, writing, and
              listening through simple explanations, authentic examples, and interactive quizzes —
              from complete beginner (A1) to proficient (C2).
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/learn" className="btn-primary px-6 py-3 text-base">
                Start Learning
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/practice" className="btn-secondary px-6 py-3 text-base">
                Take a Practice Quiz
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-forest-700">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-sage-600" aria-hidden="true" />
                Open access with no sign-up wall
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-sage-600" aria-hidden="true" />
                Structured A1 to C2 levels
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-sage-600" aria-hidden="true" />
                Instant quiz feedback & explanations
              </span>
            </div>
          </div>

          {/* Daily Vocabulary Preview Card */}
          <div className="lg:col-span-5">
            {dailyWord && (
              <div className="surface-card border-sage-200 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2 border-b border-ivory-200 pb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sage-700">
                    <Sparkles className="h-3.5 w-3.5 text-blush-400" aria-hidden="true" />
                    Word of the Day
                  </span>
                  <span className="badge-level">{dailyWord.level_code}</span>
                </div>

                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-3xl font-semibold text-forest-900">
                      {dailyWord.word}
                    </h2>
                    <p className="mt-1 text-sm text-forest-700">
                      {dailyWord.pronunciation} •{' '}
                      <span className="italic">{dailyWord.part_of_speech}</span>
                    </p>
                  </div>
                  {isSpeechSupported() && (
                    <button
                      type="button"
                      onClick={() => speakText(dailyWord.word)}
                      aria-label={`Listen to pronunciation of ${dailyWord.word}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sage-200 bg-sage-50 px-3 py-1.5 text-xs font-semibold text-sage-700 hover:bg-sage-100"
                    >
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                      Listen
                    </button>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-forest-900">
                  {dailyWord.simple_definition}
                </p>

                {dailyWord.example_sentences[0] && (
                  <p className="mt-3 rounded-lg bg-ivory-100 px-3.5 py-2.5 text-sm italic text-forest-800">
                    “{dailyWord.example_sentences[0]}”
                  </p>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-ivory-200 pt-3.5 text-sm">
                  <Link
                    to="/daily"
                    className="font-semibold text-sage-700 hover:text-forest-900 hover:underline"
                  >
                    Open Daily Learning
                  </Link>
                  <Link
                    to="/vocabulary"
                    className="font-medium text-forest-700 hover:text-forest-900 hover:underline"
                  >
                    All vocabulary →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Explore Learning Categories */}
      <section className="container-page py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-semibold text-forest-900">
              Explore Learning Categories
            </h2>
            <p className="mt-1.5 text-sm text-forest-700">
              Practise every core skill separately or follow a guided path.
            </p>
          </div>
          <Link to="/learn" className="text-sm font-semibold text-sage-700 hover:underline">
            Browse full curriculum →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.slug] ?? BookOpen;
            const count = lessons.filter((l) => l.category_slug === cat.slug).length;
            return (
              <Link
                key={cat.id}
                to={`/${cat.slug}`}
                className="surface-card group flex items-start gap-4 p-5 hover:border-sage-400"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sage-50 text-sage-700 transition-colors group-hover:bg-sage-600 group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-xl font-semibold text-forest-900">
                      {cat.name}
                    </h3>
                    {cat.slug !== 'vocabulary' && (
                      <span className="text-xs font-medium text-sage-700">
                        {count} lessons
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-forest-700">
                    {cat.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Beginner, Intermediate & Advanced Learning Paths */}
      <section className="border-y border-ivory-300 bg-white py-14">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold text-forest-900">
              Choose Your Learning Path
            </h2>
            <p className="mt-1.5 text-sm text-forest-700">
              Whether you are learning your first English sentences or polishing workplace and
              academic fluency, start at the level that feels comfortable.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-6">
              <span className="badge-level">A1 – A2</span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-forest-900">
                Beginner & Elementary
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-700">
                Build your foundation: greetings, nouns, articles, everyday questions, routines,
                shopping conversations, and simple reading passages.
              </p>
              <p className="mt-3 text-xs font-medium text-sage-700">
                {beginnerCount} structured lessons available
              </p>
              <Link
                to="/learn?level=A1"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sage-700 hover:underline"
              >
                Explore Beginner Path
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-6">
              <span className="badge-level">B1 – B2</span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-forest-900">
                Intermediate & Upper Intermediate
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-700">
                Gain independence at work and in interviews: verb tenses, modal verbs, conditionals,
                reported speech, emails, and workplace updates.
              </p>
              <p className="mt-3 text-xs font-medium text-sage-700">
                {intermediateCount} structured lessons available
              </p>
              <Link
                to="/learn?level=B1"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sage-700 hover:underline"
              >
                Explore Intermediate Path
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-6">
              <span className="badge-level">C1 – C2</span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-forest-900">
                Advanced & Proficient
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-700">
                Refine style and precision: inversion, cleft sentences, analytical reading, formal
                essays, nuanced vocabulary, and executive communication.
              </p>
              <p className="mt-3 text-xs font-medium text-sage-700">
                {advancedCount} structured lessons available
              </p>
              <Link
                to="/learn?level=C1"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sage-700 hover:underline"
              >
                Explore Advanced Path
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Lessons */}
      <section className="container-page py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-semibold text-forest-900">
              Featured Lessons
            </h2>
            <p className="mt-1.5 text-sm text-forest-700">
              Popular starting points across grammar, speaking, reading, writing, and listening.
            </p>
          </div>
          <Link to="/learn" className="text-sm font-semibold text-sage-700 hover:underline">
            View all {lessons.length} lessons →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredLessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </section>

      {/* Practice Section */}
      <section className="border-y border-ivory-300 bg-sage-50/70 py-14">
        <div className="container-page grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sage-700">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Active Practice
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-forest-900">
              Test What You Learn With Real Explanations
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-forest-700">
              Practise multiple choice, fill-in-the-blank, word matching, sentence correction,
              error identification, and reading comprehension. Every answer shows a clear
              explanation so mistakes turn into progress.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link to="/practice" className="btn-primary px-6 py-3">
              Open Quiz Centre
            </Link>
            <Link to="/daily" className="btn-secondary px-6 py-3">
              Today’s 5-Minute Challenge
            </Link>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="container-page py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-semibold text-forest-900">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 divide-y divide-ivory-300 rounded-xl border border-ivory-300 bg-white">
            {FAQS.map((item, idx) => {
              const expanded = openFaq === idx;
              return (
                <div key={item.q} className="p-5">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenFaq(expanded ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left font-semibold text-forest-900"
                  >
                    <span>{item.q}</span>
                    <span className="text-lg font-normal text-sage-700">
                      {expanded ? '−' : '+'}
                    </span>
                  </button>
                  {expanded && (
                    <p className="mt-2.5 text-sm leading-relaxed text-forest-700">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
