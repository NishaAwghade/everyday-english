import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EmptyState, LoadingState } from '../components/StateFeedback';
import { InteractiveQuizRunner } from '../components/InteractiveQuizRunner';
import { fetchQuizQuestions, fetchUserDashboardData } from '../services/dataService';
import { useAuth } from '../context/AuthContext';
import type { CategorySlug, LevelCode, QuizAttempt, QuizQuestion } from '../types/database';
import { shuffleQuestions } from '../utils/quizScoring';

export function PracticePage() {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const initialCat = (searchParams.get('category') as CategorySlug | 'all') || 'all';

  const [allQuestions, setAllQuestions] = useState<QuizQuestion[]>([]);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState<CategorySlug | 'all'>(initialCat);
  const [level, setLevel] = useState<LevelCode | 'all'>('all');
  const [questionType, setQuestionType] = useState<string>('all');
  const [questionLimit, setQuestionLimit] = useState<number>(8);
  const [seedTick, setSeedTick] = useState(0);

  const loadAttempts = () => {
    if (!user) return;
    fetchUserDashboardData(user.id).then(({ quizAttempts }) => setAttempts(quizAttempts));
  };

  useEffect(() => {
    fetchQuizQuestions().then((rows) => {
      setAllQuestions(rows);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    loadAttempts();
  }, [user]);

  const activeQuestions = useMemo(() => {
    const filtered = allQuestions.filter((q) => {
      if (category !== 'all' && q.category_slug !== category) return false;
      if (level !== 'all' && q.level_code !== level) return false;
      if (questionType !== 'all' && q.question_type !== questionType) return false;
      return true;
    });
    const ordered = seedTick > 0 ? shuffleQuestions(filtered) : filtered;
    return questionLimit === 0 ? ordered : ordered.slice(0, questionLimit);
  }, [allQuestions, category, level, questionType, questionLimit, seedTick]);

  const quizTitle = `${
    category === 'all' ? 'Mixed' : category.charAt(0).toUpperCase() + category.slice(1)
  } Practice Quiz${level === 'all' ? '' : ` (${level})`}`;

  return (
    <div className="container-page py-10">
      <PageMeta
        title="Practice & Quizzes"
        description="Test your English with interactive multiple choice, fill-in-the-blank, matching, sentence correction, error identification, and reading comprehension quizzes."
      />
      <Breadcrumbs items={[{ label: 'Practice & Quizzes' }]} />

      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
          Interactive Practice & Quizzes
        </h1>
        <p className="mt-2.5 text-base leading-relaxed text-forest-700">
          Choose a skill, level, or question style. Every submission calculates your score and
          explains the exact grammar or vocabulary rule behind each answer.
        </p>
      </div>

      {/* Quiz Builder Controls */}
      <div className="mt-8 grid gap-3 rounded-xl border border-ivory-300 bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label htmlFor="quiz-cat" className="mb-1 block text-xs font-semibold text-forest-800">
            Skill Category
          </label>
          <select
            id="quiz-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value as CategorySlug | 'all')}
            className="input-field"
          >
            <option value="all">All Categories</option>
            <option value="grammar">Grammar</option>
            <option value="vocabulary">Vocabulary</option>
            <option value="reading">Reading</option>
            <option value="speaking">Speaking</option>
            <option value="writing">Writing</option>
            <option value="listening">Listening</option>
          </select>
        </div>

        <div>
          <label htmlFor="quiz-level" className="mb-1 block text-xs font-semibold text-forest-800">
            Difficulty Level
          </label>
          <select
            id="quiz-level"
            value={level}
            onChange={(e) => setLevel(e.target.value as LevelCode | 'all')}
            className="input-field"
          >
            <option value="all">All Levels</option>
            {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as LevelCode[]).map((c) => (
              <option key={c} value={c}>
                Level {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="quiz-type" className="mb-1 block text-xs font-semibold text-forest-800">
            Question Type
          </label>
          <select
            id="quiz-type"
            value={questionType}
            onChange={(e) => setQuestionType(e.target.value)}
            className="input-field"
          >
            <option value="all">All Question Types</option>
            <option value="multiple_choice">Multiple Choice</option>
            <option value="fill_blank">Fill in the Blank</option>
            <option value="matching">Match the Following</option>
            <option value="sentence_correction">Sentence Correction</option>
            <option value="error_identification">Error Identification</option>
            <option value="reading_comprehension">Reading Comprehension</option>
            <option value="vocabulary_test">Vocabulary Test</option>
            <option value="grammar_test">Grammar Test</option>
          </select>
        </div>

        <div>
          <label htmlFor="quiz-count" className="mb-1 block text-xs font-semibold text-forest-800">
            Questions
          </label>
          <select
            id="quiz-count"
            value={questionLimit}
            onChange={(e) => setQuestionLimit(Number(e.target.value))}
            className="input-field"
          >
            <option value={5}>5 Questions</option>
            <option value={8}>8 Questions</option>
            <option value={15}>15 Questions</option>
            <option value={0}>All Matching</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={() => setSeedTick((n) => n + 1)}
            className="btn-secondary w-full"
          >
            New Random Set
          </button>
        </div>
      </div>

      {/* Quiz Runner */}
      <div className="mt-8">
        {loading ? (
          <LoadingState message="Preparing quiz questions..." />
        ) : activeQuestions.length === 0 ? (
          <EmptyState
            title="No questions match those filters"
            description="Try switching Question Type or Level to All to practise a wider mix."
            action={
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setLevel('all');
                  setQuestionType('all');
                }}
                className="btn-secondary"
              >
                Reset Quiz Filters
              </button>
            }
          />
        ) : (
          <InteractiveQuizRunner
            questions={activeQuestions}
            quizTitle={quizTitle}
            categorySlug={category === 'all' ? null : category}
            levelCode={level === 'all' ? null : level}
            onAttemptSaved={loadAttempts}
          />
        )}
      </div>

      {/* Recent Attempt History for Logged-in Users */}
      {user && attempts.length > 0 && (
        <section className="mt-14 surface-card p-6">
          <h2 className="font-display text-2xl font-semibold text-forest-900">
            Your Recent Quiz Results
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-ivory-300 text-xs uppercase tracking-wider text-forest-700">
                  <th className="py-2.5 pr-4">Quiz</th>
                  <th className="py-2.5 pr-4">Score</th>
                  <th className="py-2.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {attempts.slice(0, 8).map((att) => (
                  <tr key={att.id}>
                    <td className="py-3 pr-4 font-medium text-forest-900">{att.quiz_title}</td>
                    <td className="py-3 pr-4 text-sage-700 font-semibold">
                      {att.correct_count}/{att.total_questions} ({att.score_percentage}%)
                    </td>
                    <td className="py-3 text-forest-700">
                      {new Date(att.completed_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
