import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Search, Sparkles, Volume2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EmptyState, LoadingState } from '../components/StateFeedback';
import { InteractiveQuizRunner } from '../components/InteractiveQuizRunner';
import {
  fetchDailyLearning,
  fetchQuizQuestions,
  fetchUserDashboardData,
  fetchVocabulary,
  toggleSavedVocabulary,
} from '../services/dataService';
import { useAuth } from '../context/AuthContext';
import type { LevelCode, QuizQuestion, VocabularyItem } from '../types/database';
import { isSpeechSupported, speakText } from '../utils/speech';

export function VocabularyPage() {
  const { user } = useAuth();
  const [words, setWords] = useState<VocabularyItem[]>([]);
  const [dailyWord, setDailyWord] = useState<VocabularyItem | null>(null);
  const [vocabQuestions, setVocabQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState<LevelCode | 'all'>('all');
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  useEffect(() => {
    Promise.all([
      fetchVocabulary(),
      fetchDailyLearning(),
      fetchQuizQuestions({ category: 'vocabulary' }),
    ]).then(([vocs, daily, qs]) => {
      setWords(vocs);
      setDailyWord(daily.dailyWord);
      setVocabQuestions(qs);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!user) {
      setSavedIds(new Set());
      return;
    }
    fetchUserDashboardData(user.id).then(({ savedVocabulary }) => {
      setSavedIds(new Set(savedVocabulary.map((s) => s.vocabulary_id)));
    });
  }, [user]);

  const categories = useMemo(
    () => Array.from(new Set(words.map((w) => w.category))).sort(),
    [words]
  );

  const filtered = useMemo(() => {
    return words.filter((item) => {
      if (showSavedOnly && !savedIds.has(item.id)) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (levelFilter !== 'all' && item.level_code !== levelFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          item.word.toLowerCase().includes(q) ||
          item.meaning.toLowerCase().includes(q) ||
          item.simple_definition.toLowerCase().includes(q) ||
          item.synonyms.some((s) => s.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [words, showSavedOnly, savedIds, categoryFilter, levelFilter, search]);

  const handleToggleSave = async (vocabId: string) => {
    if (!user) return;
    const currentlySaved = savedIds.has(vocabId);
    const res = await toggleSavedVocabulary(user.id, vocabId, currentlySaved);
    if (!res.error) {
      setSavedIds((prev) => {
        const next = new Set(prev);
        if (res.saved) next.add(vocabId);
        else next.delete(vocabId);
        return next;
      });
    }
  };

  return (
    <div className="container-page py-10">
      <PageMeta
        title="Vocabulary Builder"
        description="Learn everyday and workplace English words with pronunciation, meanings, synonyms, antonyms, examples, and interactive quizzes."
      />
      <Breadcrumbs items={[{ label: 'Vocabulary' }]} />

      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
          Vocabulary Builder
        </h1>
        <p className="mt-2.5 text-base leading-relaxed text-forest-700">
          Study practical words with plain definitions, pronunciation guides, synonyms, antonyms,
          real-life sentences, and common usage notes.
        </p>
      </div>

      {/* Daily Word Spotlight */}
      {dailyWord && (
        <section className="mt-8 rounded-xl border border-sage-200 bg-white p-6 shadow-subtle">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sage-700">
              <Sparkles className="h-4 w-4 text-blush-400" aria-hidden="true" />
              Daily Word
            </span>
            <span className="badge-level">{dailyWord.level_code}</span>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-semibold text-forest-900">
                {dailyWord.word}
              </h2>
              <p className="mt-1 text-sm text-forest-700">
                {dailyWord.pronunciation} • <span className="italic">{dailyWord.part_of_speech}</span>
              </p>
            </div>
            <div className="flex gap-2">
              {isSpeechSupported() && (
                <button
                  type="button"
                  onClick={() => speakText(dailyWord.word)}
                  className="btn-secondary px-3.5 py-2 text-xs"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  Listen
                </button>
              )}
              {user && (
                <button
                  type="button"
                  onClick={() => handleToggleSave(dailyWord.id)}
                  className="btn-secondary px-3.5 py-2 text-xs"
                >
                  <Bookmark
                    className={`h-4 w-4 ${savedIds.has(dailyWord.id) ? 'fill-current' : ''}`}
                  />
                  {savedIds.has(dailyWord.id) ? 'Saved' : 'Save Word'}
                </button>
              )}
            </div>
          </div>
          <p className="mt-3 text-sm text-forest-900">
            <strong>Meaning:</strong> {dailyWord.meaning}
          </p>
          <p className="mt-1 text-sm text-forest-700">
            <strong>Simple explanation:</strong> {dailyWord.simple_definition}
          </p>
        </section>
      )}

      {/* Search & Filters */}
      <div className="mt-8 flex flex-col gap-3 rounded-xl border border-ivory-300 bg-white p-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <label htmlFor="vocab-search" className="sr-only">
            Search vocabulary words
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-700/50"
            aria-hidden="true"
          />
          <input
            id="vocab-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by word, meaning, or synonym..."
            className="input-field pl-9"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter vocabulary by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="input-field w-auto"
          >
            <option value="all">All Topics</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter vocabulary by level"
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value as LevelCode | 'all')}
            className="input-field w-auto"
          >
            <option value="all">All Levels</option>
            {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as LevelCode[]).map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>

          {user && (
            <button
              type="button"
              onClick={() => setShowSavedOnly((v) => !v)}
              aria-pressed={showSavedOnly}
              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                showSavedOnly
                  ? 'border-sage-600 bg-sage-600 text-white'
                  : 'border-ivory-300 bg-ivory-50 text-forest-800 hover:bg-ivory-200'
              }`}
            >
              Saved ({savedIds.size})
            </button>
          )}
        </div>
      </div>

      {/* Word Cards */}
      <div className="mt-8">
        {loading ? (
          <LoadingState message="Loading vocabulary..." />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No words match your filter"
            description="Clear the search query or select All Topics to see all words."
            action={
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategoryFilter('all');
                  setLevelFilter('all');
                  setShowSavedOnly(false);
                }}
                className="btn-secondary"
              >
                Reset Filters
              </button>
            }
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filtered.map((item) => {
              const isSaved = savedIds.has(item.id);
              return (
                <article key={item.id} className="surface-card flex flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-2xl font-semibold text-forest-900">
                            {item.word}
                          </h3>
                          <span className="badge-level">{item.level_code}</span>
                          <span className="badge-accent">{item.category}</span>
                        </div>
                        <p className="mt-1 text-xs text-forest-700">
                          {item.pronunciation} •{' '}
                          <span className="italic">{item.part_of_speech}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {isSpeechSupported() && (
                          <button
                            type="button"
                            onClick={() => speakText(item.word)}
                            aria-label={`Pronounce ${item.word}`}
                            className="rounded-lg border border-ivory-300 bg-ivory-50 p-2 text-sage-700 hover:bg-sage-50"
                          >
                            <Volume2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                        {user && (
                          <button
                            type="button"
                            onClick={() => handleToggleSave(item.id)}
                            aria-label={isSaved ? `Remove ${item.word} from saved` : `Save ${item.word}`}
                            className={`rounded-lg border p-2 transition-colors ${
                              isSaved
                                ? 'border-blush-300 bg-blush-50 text-forest-900'
                                : 'border-ivory-300 bg-ivory-50 text-forest-700 hover:bg-sage-50'
                            }`}
                          >
                            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="mt-3 text-sm font-medium text-forest-900">{item.simple_definition}</p>
                    <p className="mt-1 text-xs text-forest-700">{item.meaning}</p>

                    <div className="mt-3 space-y-1.5">
                      {item.example_sentences.map((sent, i) => (
                        <p key={i} className="rounded-md bg-ivory-100 px-3 py-2 text-xs text-forest-800">
                          “{sent}”
                        </p>
                      ))}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-forest-700">
                      {item.synonyms.length > 0 && (
                        <span>
                          <strong className="text-forest-900">Synonyms:</strong>{' '}
                          {item.synonyms.join(', ')}
                        </span>
                      )}
                      {item.antonyms.length > 0 && (
                        <span>
                          <strong className="text-forest-900">Antonyms:</strong>{' '}
                          {item.antonyms.join(', ')}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-4 border-t border-ivory-200 pt-2.5 text-xs text-sage-700">
                    <strong>Usage note:</strong> {item.common_usage}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Vocabulary Quiz Section */}
      {vocabQuestions.length > 0 && (
        <section className="mt-14 surface-card p-6 sm:p-8">
          <InteractiveQuizRunner
            questions={vocabQuestions}
            quizTitle="Vocabulary Practice Quiz"
            categorySlug="vocabulary"
          />
        </section>
      )}
    </div>
  );
}
