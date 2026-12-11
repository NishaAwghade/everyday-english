import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LessonCard } from '../components/LessonCard';
import { EmptyState, LoadingState } from '../components/StateFeedback';
import {
  fetchCategories,
  fetchLessons,
  fetchLevels,
  fetchUserDashboardData,
  toggleSavedLesson,
} from '../services/dataService';
import { useAuth } from '../context/AuthContext';
import type { Category, CategorySlug, LearningLevel, Lesson, LevelCode } from '../types/database';

export function LearnPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuth();

  const initialLevel = (searchParams.get('level') as LevelCode | 'all') || 'all';
  const initialCat = (searchParams.get('category') as CategorySlug | 'all') || 'all';

  const [levels, setLevels] = useState<LearningLevel[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedLevel, setSelectedLevel] = useState<LevelCode | 'all'>(initialLevel);
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>(initialCat);
  const [search, setSearch] = useState('');

  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    Promise.all([fetchLevels(), fetchCategories(), fetchLessons()]).then(([lvls, cats, les]) => {
      setLevels(lvls);
      setCategories(cats);
      setLessons(les);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!user) {
      setCompletedIds(new Set());
      setSavedIds(new Set());
      return;
    }
    fetchUserDashboardData(user.id).then(({ progress, savedLessons }) => {
      setCompletedIds(
        new Set(progress.filter((p) => p.status === 'completed').map((p) => p.lesson_id))
      );
      setSavedIds(new Set(savedLessons.map((s) => s.lesson_id)));
    });
  }, [user]);

  const handleSelectLevel = (code: LevelCode | 'all') => {
    setSelectedLevel(code);
    const next = new URLSearchParams(searchParams);
    if (code === 'all') next.delete('level');
    else next.set('level', code);
    setSearchParams(next, { replace: true });
  };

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

  const filteredLessons = useMemo(() => {
    return lessons.filter((l) => {
      if (selectedLevel !== 'all' && l.level_code !== selectedLevel) return false;
      if (selectedCategory !== 'all' && l.category_slug !== selectedCategory) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          l.title.toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q) ||
          l.category_slug.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [lessons, selectedLevel, selectedCategory, search]);

  return (
    <div className="container-page py-10">
      <PageMeta
        title="Learn English (A1–C2)"
        description="Explore structured English lessons organized by CEFR level from Beginner (A1) to Proficient (C2)."
      />
      <Breadcrumbs items={[{ label: 'Learn English' }]} />

      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
          Structured Learning Paths (A1 to C2)
        </h1>
        <p className="mt-2.5 text-base leading-relaxed text-forest-700">
          Choose your level below or browse every topic by skill. Each level shows the exact
          number of lessons currently published so you always know what is available.
        </p>
      </div>

      {/* 6 CEFR Level Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {levels.map((lvl) => {
          const count = lessons.filter((l) => l.level_code === lvl.code).length;
          const active = selectedLevel === lvl.code;
          return (
            <button
              key={lvl.code}
              type="button"
              onClick={() => handleSelectLevel(active ? 'all' : lvl.code)}
              aria-pressed={active}
              className={`rounded-xl border p-5 text-left transition-colors ${
                active
                  ? 'border-sage-600 bg-sage-50 shadow-subtle'
                  : 'border-ivory-300 bg-white hover:border-sage-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="badge-level">{lvl.code}</span>
                <span className="text-xs font-medium text-forest-700">
                  {count} {count === 1 ? 'lesson' : 'lessons'}
                </span>
              </div>
              <h2 className="mt-2.5 font-display text-xl font-semibold text-forest-900">
                {lvl.name}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-forest-700">{lvl.description}</p>
            </button>
          );
        })}
      </div>

      {/* Filter Bar */}
      <div className="mt-8 flex flex-col gap-3 rounded-xl border border-ivory-300 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <label htmlFor="learn-search" className="sr-only">
            Filter lessons by keyword
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-700/50"
            aria-hidden="true"
          />
          <input
            id="learn-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter lessons by topic or keyword..."
            className="input-field pl-9"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            aria-label="Filter by level"
            value={selectedLevel}
            onChange={(e) => handleSelectLevel(e.target.value as LevelCode | 'all')}
            className="input-field w-auto"
          >
            <option value="all">All Levels</option>
            {levels.map((l) => (
              <option key={l.code} value={l.code}>
                {l.code} — {l.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as CategorySlug | 'all')}
            className="input-field w-auto"
          >
            <option value="all">All Categories</option>
            {categories
              .filter((c) => c.slug !== 'vocabulary')
              .map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
          </select>
        </div>
      </div>

      {/* Lesson Grid */}
      <div className="mt-8">
        {loading ? (
          <LoadingState message="Loading learning paths..." />
        ) : filteredLessons.length === 0 ? (
          <EmptyState
            title="No lessons match these filters"
            description="Try clearing the search box or switching to All Levels."
            action={
              <button
                type="button"
                onClick={() => {
                  handleSelectLevel('all');
                  setSelectedCategory('all');
                  setSearch('');
                }}
                className="btn-secondary"
              >
                Reset Filters
              </button>
            }
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredLessons.map((lesson) => (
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
