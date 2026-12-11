import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LessonCard } from '../components/LessonCard';
import { EmptyState, LoadingState } from '../components/StateFeedback';
import { fetchLessons, fetchUserDashboardData, toggleSavedLesson } from '../services/dataService';
import { useAuth } from '../context/AuthContext';
import type { CategorySlug, Lesson, LevelCode } from '../types/database';

const CATEGORY_COPY: Record<
  Exclude<CategorySlug, 'vocabulary'>,
  { title: string; subtitle: string; focusNote: string }
> = {
  grammar: {
    title: 'Systematic English Grammar',
    subtitle:
      'Step-by-step explanations from Parts of Speech to Advanced Clauses, with rules, natural examples, common mistakes, and practice questions.',
    focusNote: 'Every grammar lesson includes clear rules, side-by-side mistake fixes, and practice questions with explanations.',
  },
  speaking: {
    title: 'Speaking & Real-Life Conversations',
    subtitle:
      'Practise everyday dialogues for greetings, routines, shopping, work meetings, job interviews, phone calls, and travel.',
    focusNote: 'Use the built-in audio playback to listen and repeat lines aloud at your own pace.',
  },
  reading: {
    title: 'Reading Passages & Short Stories',
    subtitle:
      'Graded readings from beginner stories to analytical essays, paired with vocabulary glossaries and comprehension questions.',
    focusNote: 'Read slowly first for the main idea, then open the glossary notes for new phrases.',
  },
  writing: {
    title: 'Writing: Sentences, Emails, Letters & Essays',
    subtitle:
      'Build clear sentences, structured paragraphs, polite workplace emails, formal and informal letters, job applications, and essays.',
    focusNote: 'Each writing guide includes a reusable template, a realistic model text, and a scratchpad to draft your own.',
  },
  listening: {
    title: 'Listening Comprehension & Dictation',
    subtitle:
      'Train your ear with everyday audio tracks, adjustable playback speeds, dictation drills, and comprehension checks.',
    focusNote: 'Try listening once before revealing the transcript so you train real-world comprehension.',
  },
};

export function CategoryHubPage({ category }: { category: Exclude<CategorySlug, 'vocabulary'> }) {
  const { user } = useAuth();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [levelFilter, setLevelFilter] = useState<LevelCode | 'all'>('all');
  const [search, setSearch] = useState('');
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  const copy = CATEGORY_COPY[category];

  useEffect(() => {
    setLoading(true);
    setLevelFilter('all');
    setSearch('');
    fetchLessons({ category }).then((rows) => {
      setLessons(rows);
      setLoading(false);
    });
  }, [category]);

  useEffect(() => {
    if (!user) return;
    fetchUserDashboardData(user.id).then(({ progress, savedLessons }) => {
      setCompletedIds(
        new Set(progress.filter((p) => p.status === 'completed').map((p) => p.lesson_id))
      );
      setSavedIds(new Set(savedLessons.map((s) => s.lesson_id)));
    });
  }, [user]);

  const filtered = useMemo(() => {
    return lessons.filter((l) => {
      if (levelFilter !== 'all' && l.level_code !== levelFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return l.title.toLowerCase().includes(q) || l.summary.toLowerCase().includes(q);
      }
      return true;
    });
  }, [lessons, levelFilter, search]);

  const handleToggleSave = async (lessonId: string) => {
    if (!user) return;
    const currentlySaved = savedIds.has(lessonId);
    const res = await toggleSavedLesson(user.id, lessonId, currentlySaved);
    if (!res.error) {
      setSavedIds((prev) => {
        const next = new Set(prev);
        if (res.saved) next.add(lessonId);
        else next.delete(lessonId);
        return next;
      });
    }
  };

  return (
    <div className="container-page py-10">
      <PageMeta title={copy.title} description={copy.subtitle} />
      <Breadcrumbs items={[{ label: copy.title }]} />

      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ivory-300 pb-6">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
            {copy.title}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-forest-700">{copy.subtitle}</p>
          <p className="mt-2 text-xs font-medium text-sage-700">{copy.focusNote}</p>
        </div>
        <Link to={`/practice?category=${category}`} className="btn-secondary">
          Practise {category.charAt(0).toUpperCase() + category.slice(1)} Quizzes
        </Link>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-ivory-300 bg-white p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <label htmlFor="category-search" className="sr-only">
            Search {category} lessons
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-700/50"
            aria-hidden="true"
          />
          <input
            id="category-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${category} lessons...`}
            className="input-field pl-9"
          />
        </div>

        <select
          aria-label="Filter by level"
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value as LevelCode | 'all')}
          className="input-field sm:w-52"
        >
          <option value="all">All Levels ({lessons.length})</option>
          {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as LevelCode[]).map((code) => (
            <option key={code} value={code}>
              Level {code}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-8">
        {loading ? (
          <LoadingState message={`Loading ${category} lessons...`} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No lessons found"
            description="Try adjusting your level filter or search term."
            action={
              <button
                type="button"
                onClick={() => {
                  setLevelFilter('all');
                  setSearch('');
                }}
                className="btn-secondary"
              >
                Show all {category} lessons
              </button>
            }
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                isCompleted={completedIds.has(lesson.id)}
                isSaved={savedIds.has(lesson.id)}
                onToggleSave={user ? handleToggleSave : undefined}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
