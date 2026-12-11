import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Plus, ShieldAlert, Trash2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AlertBanner, LoadingState } from '../components/StateFeedback';
import { useAuth } from '../context/AuthContext';
import {
  adminCreateQuestion,
  adminDeleteLesson,
  adminDeleteQuestion,
  adminDeleteVocabulary,
  adminToggleLessonPublished,
  adminUpdateLevel,
  adminUpsertLesson,
  adminUpsertVocabulary,
  fetchLessons,
  fetchLevels,
  fetchQuizQuestions,
  fetchVocabulary,
} from '../services/dataService';
import type {
  CategorySlug,
  LearningLevel,
  Lesson,
  LevelCode,
  QuestionType,
  QuizQuestion,
  VocabularyItem,
} from '../types/database';

type AdminTab = 'lessons' | 'vocabulary' | 'quizzes' | 'levels';

export function AdminPage() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const [tab, setTab] = useState<AdminTab>('lessons');
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [vocab, setVocab] = useState<VocabularyItem[]>([]);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [levels, setLevels] = useState<LearningLevel[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  // New/Edit Lesson Form
  const [editingLessonId, setEditingLessonId] = useState<string | undefined>(undefined);
  const [lesTitle, setLesTitle] = useState('');
  const [lesSlug, setLesSlug] = useState('');
  const [lesSummary, setLesSummary] = useState('');
  const [lesLevel, setLesLevel] = useState<LevelCode>('A1');
  const [lesCat, setLesCat] = useState<CategorySlug>('grammar');
  const [lesMinutes, setLesMinutes] = useState(10);
  const [lesBody, setLesBody] = useState('');

  // New Vocabulary Form
  const [vocWord, setVocWord] = useState('');
  const [vocPron, setVocPron] = useState('');
  const [vocPos, setVocPos] = useState('Noun');
  const [vocDef, setVocDef] = useState('');
  const [vocMeaning, setVocMeaning] = useState('');
  const [vocUsage, setVocUsage] = useState('');
  const [vocExample, setVocExample] = useState('');
  const [vocCat, setVocCat] = useState('Daily Life');
  const [vocLevel, setVocLevel] = useState<LevelCode>('A1');

  // New Quiz Question Form
  const [qPrompt, setQPrompt] = useState('');
  const [qCat, setQCat] = useState<CategorySlug>('grammar');
  const [qLevel, setQLevel] = useState<LevelCode>('A1');
  const [qType, setQType] = useState<QuestionType>('multiple_choice');
  const [qOptionsRaw, setQOptionsRaw] = useState('');
  const [qAnswer, setQAnswer] = useState('');
  const [qExplanation, setQExplanation] = useState('');

  const refreshAll = async () => {
    setLoading(true);
    const [les, voc, qs, lvls] = await Promise.all([
      fetchLessons({ includeUnpublished: true }),
      fetchVocabulary({ includeUnpublished: true }),
      fetchQuizQuestions({ includeUnpublished: true }),
      fetchLevels(),
    ]);
    setLessons(les);
    setVocab(voc);
    setQuestions(qs);
    setLevels(lvls);
    setLoading(false);
  };

  useEffect(() => {
    if (isAdmin) {
      refreshAll();
    } else {
      setLoading(false);
    }
  }, [isAdmin]);

  if (authLoading || loading) {
    return (
      <div className="container-page py-10">
        <LoadingState message="Verifying administrator access..." />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="container-page py-12">
        <PageMeta title="Access Restricted" />
        <div className="mx-auto max-w-lg surface-card p-8 text-center">
          <ShieldAlert className="mx-auto h-10 w-10 text-blush-400" aria-hidden="true" />
          <h1 className="mt-3 font-display text-2xl font-semibold text-forest-900">
            Administrator Access Required
          </h1>
          <p className="mt-2 text-sm text-forest-700">
            This content management panel is restricted to authorized administrators and enforced
            by PostgreSQL Row Level Security.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/" className="btn-primary">
              Return Home
            </Link>
            <Link to="/learn" className="btn-secondary">
              Browse Lessons
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSaveLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const slug =
      lesSlug.trim() ||
      lesTitle
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    const { error } = await adminUpsertLesson(
      {
        id: editingLessonId,
        title: lesTitle.trim(),
        slug,
        summary: lesSummary.trim(),
        level_code: lesLevel,
        category_slug: lesCat,
        estimated_minutes: lesMinutes,
        is_published: true,
      },
      lesBody.trim() ? { heading: 'Lesson Overview', body_markdown: lesBody.trim() } : undefined
    );

    if (error) {
      setFeedback({ type: 'error', text: error });
    } else {
      setFeedback({
        type: 'success',
        text: editingLessonId ? 'Lesson updated.' : 'New lesson created and published.',
      });
      setEditingLessonId(undefined);
      setLesTitle('');
      setLesSlug('');
      setLesSummary('');
      setLesBody('');
      await refreshAll();
    }
  };

  const handleSaveVocab = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const { error } = await adminUpsertVocabulary({
      word: vocWord.trim(),
      pronunciation: vocPron.trim(),
      part_of_speech: vocPos.trim(),
      simple_definition: vocDef.trim(),
      meaning: vocMeaning.trim() || vocDef.trim(),
      synonyms: [],
      antonyms: [],
      example_sentences: vocExample.trim() ? [vocExample.trim()] : [],
      common_usage: vocUsage.trim() || 'Everyday use.',
      category: vocCat.trim(),
      level_code: vocLevel,
      is_published: true,
    });
    if (error) {
      setFeedback({ type: 'error', text: error });
    } else {
      setFeedback({ type: 'success', text: 'Vocabulary entry added.' });
      setVocWord('');
      setVocPron('');
      setVocDef('');
      setVocMeaning('');
      setVocExample('');
      setVocUsage('');
      await refreshAll();
    }
  };

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const opts = qOptionsRaw
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const { error } = await adminCreateQuestion({
      lesson_id: null,
      category_slug: qCat,
      level_code: qLevel,
      question_type: qType,
      prompt: qPrompt.trim(),
      passage_or_context: null,
      options: opts,
      correct_answer: qAnswer.trim(),
      explanation: qExplanation.trim(),
      difficulty:
        qLevel === 'A1'
          ? 'Beginner'
          : qLevel === 'A2'
          ? 'Elementary'
          : qLevel === 'B1'
          ? 'Intermediate'
          : qLevel === 'B2'
          ? 'Upper Intermediate'
          : qLevel === 'C1'
          ? 'Advanced'
          : 'Proficient',
      is_published: true,
    });
    if (error) {
      setFeedback({ type: 'error', text: error });
    } else {
      setFeedback({ type: 'success', text: 'Quiz question created.' });
      setQPrompt('');
      setQOptionsRaw('');
      setQAnswer('');
      setQExplanation('');
      await refreshAll();
    }
  };

  return (
    <div className="container-page py-10">
      <PageMeta title="Admin Content Management" />
      <Breadcrumbs items={[{ label: 'Admin CMS' }]} />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
            Content Administration
          </h1>
          <p className="mt-1 text-sm text-forest-700">
            Manage lessons, vocabulary, quiz questions, and CEFR learning levels.
          </p>
        </div>
      </div>

      {feedback && (
        <div className="mt-5">
          <AlertBanner variant={feedback.type} message={feedback.text} />
        </div>
      )}

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-ivory-300 pb-3">
        {(
          [
            { id: 'lessons', label: `Lessons (${lessons.length})` },
            { id: 'vocabulary', label: `Vocabulary (${vocab.length})` },
            { id: 'quizzes', label: `Quiz Questions (${questions.length})` },
            { id: 'levels', label: `Levels (${levels.length})` },
          ] as { id: AdminTab; label: string }[]
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              tab === t.id
                ? 'bg-sage-600 text-white'
                : 'border border-ivory-300 bg-white text-forest-800 hover:bg-ivory-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* LESSONS TAB */}
      {tab === 'lessons' && (
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleSaveLesson} className="surface-card space-y-4 p-6 lg:col-span-5">
            <h2 className="font-display text-xl font-semibold text-forest-900">
              {editingLessonId ? 'Edit Lesson' : 'Add New Lesson'}
            </h2>
            <div>
              <label className="mb-1 block text-xs font-semibold">Title</label>
              <input
                required
                value={lesTitle}
                onChange={(e) => setLesTitle(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Slug (optional)</label>
              <input
                value={lesSlug}
                onChange={(e) => setLesSlug(e.target.value)}
                placeholder="auto-generated-from-title"
                className="input-field"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="mb-1 block text-xs font-semibold">Level</label>
                <select
                  value={lesLevel}
                  onChange={(e) => setLesLevel(e.target.value as LevelCode)}
                  className="input-field"
                >
                  {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as LevelCode[]).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Category</label>
                <select
                  value={lesCat}
                  onChange={(e) => setLesCat(e.target.value as CategorySlug)}
                  className="input-field"
                >
                  <option value="grammar">Grammar</option>
                  <option value="speaking">Speaking</option>
                  <option value="reading">Reading</option>
                  <option value="writing">Writing</option>
                  <option value="listening">Listening</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Minutes</label>
                <input
                  type="number"
                  min={1}
                  value={lesMinutes}
                  onChange={(e) => setLesMinutes(Number(e.target.value))}
                  className="input-field"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Summary</label>
              <textarea
                required
                rows={2}
                value={lesSummary}
                onChange={(e) => setLesSummary(e.target.value)}
                className="input-field"
              />
            </div>
            {!editingLessonId && (
              <div>
                <label className="mb-1 block text-xs font-semibold">Opening Explanation</label>
                <textarea
                  rows={3}
                  value={lesBody}
                  onChange={(e) => setLesBody(e.target.value)}
                  className="input-field"
                />
              </div>
            )}
            <div className="flex gap-2">
              <button type="submit" className="btn-primary flex-1">
                <Plus className="h-4 w-4" aria-hidden="true" />
                {editingLessonId ? 'Save Changes' : 'Publish Lesson'}
              </button>
              {editingLessonId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingLessonId(undefined);
                    setLesTitle('');
                    setLesSlug('');
                    setLesSummary('');
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {lessons.map((l) => (
              <div
                key={l.id}
                className="surface-card flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="badge-level">{l.level_code}</span>
                    <span className="badge-accent capitalize">{l.category_slug}</span>
                    {!l.is_published && (
                      <span className="rounded bg-ivory-200 px-2 py-0.5 text-xs font-semibold text-forest-700">
                        Draft
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-semibold text-forest-900">{l.title}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingLessonId(l.id);
                      setLesTitle(l.title);
                      setLesSlug(l.slug);
                      setLesSummary(l.summary);
                      setLesLevel(l.level_code);
                      setLesCat(l.category_slug);
                      setLesMinutes(l.estimated_minutes);
                    }}
                    className="btn-secondary px-3 py-1.5 text-xs"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await adminToggleLessonPublished(l.id, !l.is_published);
                      await refreshAll();
                    }}
                    aria-label={l.is_published ? 'Unpublish lesson' : 'Publish lesson'}
                    className="btn-subtle px-2.5 py-1.5 text-xs"
                  >
                    {l.is_published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await adminDeleteLesson(l.id);
                      await refreshAll();
                    }}
                    aria-label={`Delete ${l.title}`}
                    className="rounded-lg p-2 text-blush-400 hover:bg-blush-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VOCABULARY TAB */}
      {tab === 'vocabulary' && (
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleSaveVocab} className="surface-card space-y-3 p-6 lg:col-span-5">
            <h2 className="font-display text-xl font-semibold text-forest-900">
              Add Vocabulary Word
            </h2>
            <input
              required
              placeholder="Word"
              value={vocWord}
              onChange={(e) => setVocWord(e.target.value)}
              className="input-field"
            />
            <input
              required
              placeholder="Pronunciation (e.g., /ˈklær.ɪ.faɪ/)"
              value={vocPron}
              onChange={(e) => setVocPron(e.target.value)}
              className="input-field"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                required
                placeholder="Part of speech"
                value={vocPos}
                onChange={(e) => setVocPos(e.target.value)}
                className="input-field"
              />
              <input
                required
                placeholder="Category"
                value={vocCat}
                onChange={(e) => setVocCat(e.target.value)}
                className="input-field"
              />
              <select
                value={vocLevel}
                onChange={(e) => setVocLevel(e.target.value as LevelCode)}
                className="input-field"
              >
                {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as LevelCode[]).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <input
              required
              placeholder="Simple definition"
              value={vocDef}
              onChange={(e) => setVocDef(e.target.value)}
              className="input-field"
            />
            <input
              placeholder="Detailed dictionary meaning"
              value={vocMeaning}
              onChange={(e) => setVocMeaning(e.target.value)}
              className="input-field"
            />
            <input
              placeholder="Example sentence"
              value={vocExample}
              onChange={(e) => setVocExample(e.target.value)}
              className="input-field"
            />
            <input
              placeholder="Common usage note"
              value={vocUsage}
              onChange={(e) => setVocUsage(e.target.value)}
              className="input-field"
            />
            <button type="submit" className="btn-primary w-full">
              Add Vocabulary Word
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {vocab.map((v) => (
              <div key={v.id} className="surface-card flex items-center justify-between p-4">
                <div>
                  <div className="flex items-center gap-2">
                    <strong className="font-display text-lg">{v.word}</strong>
                    <span className="badge-level">{v.level_code}</span>
                    <span className="text-xs text-forest-700">{v.category}</span>
                  </div>
                  <p className="text-xs text-forest-700">{v.simple_definition}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await adminDeleteVocabulary(v.id);
                    await refreshAll();
                  }}
                  aria-label={`Delete ${v.word}`}
                  className="rounded-lg p-2 text-blush-400 hover:bg-blush-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* QUIZZES TAB */}
      {tab === 'quizzes' && (
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleCreateQuestion} className="surface-card space-y-3 p-6 lg:col-span-5">
            <h2 className="font-display text-xl font-semibold text-forest-900">
              Create Quiz Question
            </h2>
            <div className="grid grid-cols-3 gap-2">
              <select
                value={qCat}
                onChange={(e) => setQCat(e.target.value as CategorySlug)}
                className="input-field"
              >
                <option value="grammar">Grammar</option>
                <option value="vocabulary">Vocabulary</option>
                <option value="reading">Reading</option>
                <option value="speaking">Speaking</option>
                <option value="writing">Writing</option>
                <option value="listening">Listening</option>
              </select>
              <select
                value={qLevel}
                onChange={(e) => setQLevel(e.target.value as LevelCode)}
                className="input-field"
              >
                {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as LevelCode[]).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={qType}
                onChange={(e) => setQType(e.target.value as QuestionType)}
                className="input-field"
              >
                <option value="multiple_choice">Multiple Choice</option>
                <option value="fill_blank">Fill Blank</option>
                <option value="sentence_correction">Correction</option>
                <option value="error_identification">Error ID</option>
                <option value="vocabulary_test">Vocab Test</option>
                <option value="grammar_test">Grammar Test</option>
              </select>
            </div>
            <textarea
              required
              rows={2}
              placeholder="Question prompt"
              value={qPrompt}
              onChange={(e) => setQPrompt(e.target.value)}
              className="input-field"
            />
            <textarea
              rows={4}
              placeholder="Answer options (one per line)"
              value={qOptionsRaw}
              onChange={(e) => setQOptionsRaw(e.target.value)}
              className="input-field"
            />
            <input
              required
              placeholder="Exact correct answer"
              value={qAnswer}
              onChange={(e) => setQAnswer(e.target.value)}
              className="input-field"
            />
            <textarea
              required
              rows={2}
              placeholder="Clear explanation shown after answering"
              value={qExplanation}
              onChange={(e) => setQExplanation(e.target.value)}
              className="input-field"
            />
            <button type="submit" className="btn-primary w-full">
              Add Quiz Question
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {questions.map((q) => (
              <div key={q.id} className="surface-card flex items-start justify-between gap-3 p-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="badge-level">{q.level_code}</span>
                    <span className="badge-accent capitalize">{q.category_slug}</span>
                    <span className="text-xs text-forest-700">{q.question_type}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-forest-900">{q.prompt}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await adminDeleteQuestion(q.id);
                    await refreshAll();
                  }}
                  aria-label="Delete question"
                  className="rounded-lg p-2 text-blush-400 hover:bg-blush-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LEVELS TAB */}
      {tab === 'levels' && (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {levels.map((lvl) => (
            <LevelEditorCard key={lvl.id} level={lvl} onUpdated={refreshAll} />
          ))}
        </div>
      )}
    </div>
  );
}

function LevelEditorCard({
  level,
  onUpdated,
}: {
  level: LearningLevel;
  onUpdated: () => Promise<void>;
}) {
  const [name, setName] = useState(level.name);
  const [description, setDescription] = useState(level.description);
  const [audience, setAudience] = useState(level.target_audience);
  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    const { error } = await adminUpdateLevel(level.id, {
      name,
      description,
      target_audience: audience,
    });
    if (!error) {
      setSaved(true);
      await onUpdated();
    }
  };

  return (
    <form onSubmit={handleSave} className="surface-card space-y-3 p-5">
      <div className="flex items-center justify-between">
        <span className="badge-level">{level.code}</span>
        {saved && <span className="text-xs font-semibold text-sage-700">Saved</span>}
      </div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-label={`Level ${level.code} name`}
        className="input-field font-semibold"
      />
      <textarea
        rows={2}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        aria-label={`Level ${level.code} description`}
        className="input-field"
      />
      <input
        value={audience}
        onChange={(e) => setAudience(e.target.value)}
        aria-label={`Level ${level.code} audience`}
        className="input-field text-xs"
      />
      <button type="submit" className="btn-secondary px-4 py-1.5 text-xs">
        Save Level {level.code}
      </button>
    </form>
  );
}
