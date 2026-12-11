import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Volume2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LessonCard } from '../components/LessonCard';
import { EmptyState, LoadingState } from '../components/StateFeedback';
import { fetchLessons, fetchVocabulary } from '../services/dataService';
import type { CategorySlug, Lesson, LevelCode, VocabularyItem } from '../types/database';
import { isSpeechSupported, speakText } from '../utils/speech';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [level, setLevel] = useState<LevelCode | 'all'>('all');
  const [category, setCategory] = useState<CategorySlug | 'all'>('all');
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [words, setWords] = useState<VocabularyItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetchLessons({ search: query, level, category }),
      category === 'all' || category === 'vocabulary'
        ? fetchVocabulary({ search: query, level })
        : Promise.resolve([]),
    ]).then(([les, voc]) => {
      setLessons(les);
      setWords(voc);
      setLoading(false);
    });
  }, [query, level, category]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="container-page py-10">
      <PageMeta title="Search Curriculum" description="Search Everyday English lessons and vocabulary words." />
      <Breadcrumbs items={[{ label: 'Search' }]} />

      <h1 className="font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
        Search Lessons & Vocabulary
      </h1>

      <form
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col gap-3 rounded-xl border border-ivory-300 bg-white p-4 md:flex-row"
      >
        <div className="relative flex-1">
          <label htmlFor="global-search-input" className="sr-only">
            Search query
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-700/50"
            aria-hidden="true"
          />
          <input
            id="global-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search grammar, conditionals, emails, vocabulary..."
            className="input-field pl-9"
          />
        </div>

        <select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value as CategorySlug | 'all')}
          className="input-field md:w-44"
        >
          <option value="all">All Categories</option>
          <option value="grammar">Grammar</option>
          <option value="vocabulary">Vocabulary</option>
          <option value="speaking">Speaking</option>
          <option value="reading">Reading</option>
          <option value="writing">Writing</option>
          <option value="listening">Listening</option>
        </select>

        <select
          aria-label="Filter by level"
          value={level}
          onChange={(e) => setLevel(e.target.value as LevelCode | 'all')}
          className="input-field md:w-36"
        >
          <option value="all">All Levels</option>
          {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as LevelCode[]).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </form>

      {loading ? (
        <div className="mt-8">
          <LoadingState message="Searching..." />
        </div>
      ) : lessons.length === 0 && words.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No matching results"
            description="Try a shorter keyword such as 'tenses', 'email', 'interview', or 'polite'."
          />
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          {lessons.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-semibold text-forest-900">
                Matching Lessons ({lessons.length})
              </h2>
              <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {lessons.map((l) => (
                  <LessonCard key={l.id} lesson={l} />
                ))}
              </div>
            </section>
          )}

          {words.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-semibold text-forest-900">
                Matching Vocabulary ({words.length})
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {words.map((w) => (
                  <div key={w.id} className="surface-card p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xl font-semibold text-forest-900">
                        {w.word}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="badge-level">{w.level_code}</span>
                        {isSpeechSupported() && (
                          <button
                            type="button"
                            onClick={() => speakText(w.word)}
                            aria-label={`Pronounce ${w.word}`}
                            className="rounded p-1 text-sage-700 hover:bg-sage-50"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="mt-1 text-xs text-forest-700">{w.part_of_speech}</p>
                    <p className="mt-2 text-sm text-forest-900">{w.simple_definition}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
