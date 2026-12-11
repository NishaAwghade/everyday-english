import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Shuffle, XCircle } from 'lucide-react';
import type { CategorySlug, LevelCode, MatchingPair, QuizQuestion } from '../types/database';
import { evaluateQuestionAnswer, scoreQuizSubmission, shuffleQuestions } from '../utils/quizScoring';
import { saveQuizAttempt } from '../services/dataService';
import { useAuth } from '../context/AuthContext';

interface InteractiveQuizRunnerProps {
  questions: QuizQuestion[];
  quizTitle: string;
  categorySlug?: CategorySlug | null;
  levelCode?: LevelCode | null;
  lessonId?: string | null;
  allowShuffle?: boolean;
  onAttemptSaved?: () => void;
}

export function InteractiveQuizRunner({
  questions,
  quizTitle,
  categorySlug = null,
  levelCode = null,
  lessonId = null,
  allowShuffle = true,
  onAttemptSaved,
}: InteractiveQuizRunnerProps) {
  const { user } = useAuth();
  const [orderedQuestions, setOrderedQuestions] = useState<QuizQuestion[]>(questions);
  const [answers, setAnswers] = useState<Record<string, string | Record<string, string>>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  useEffect(() => {
    setOrderedQuestions(questions);
    setAnswers({});
    setCheckedIds({});
    setSubmitted(false);
    setSaveMessage(null);
  }, [questions]);

  const result = useMemo(
    () => scoreQuizSubmission(orderedQuestions, answers),
    [orderedQuestions, answers]
  );

  const handleSelectAnswer = (qId: string, val: string | Record<string, string>) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  };

  const handleCheckSingle = (qId: string) => {
    setCheckedIds((prev) => ({ ...prev, [qId]: true }));
  };

  const handleSubmitQuiz = async () => {
    setSubmitted(true);
    const allChecked: Record<string, boolean> = {};
    for (const q of orderedQuestions) {
      allChecked[q.id] = true;
    }
    setCheckedIds(allChecked);

    if (user && orderedQuestions.length > 0) {
      const { error } = await saveQuizAttempt({
        userId: user.id,
        quizTitle,
        categorySlug,
        levelCode,
        lessonId,
        totalQuestions: result.totalQuestions,
        correctCount: result.correctCount,
        scorePercentage: result.scorePercentage,
        answersDetail: result.details,
      });
      if (!error) {
        setSaveMessage('Result saved to My Progress.');
        onAttemptSaved?.();
      } else {
        setSaveMessage(`Could not save attempt: ${error}`);
      }
    }
  };

  const handleRetry = (shuffle = false) => {
    setAnswers({});
    setCheckedIds({});
    setSubmitted(false);
    setSaveMessage(null);
    if (shuffle) {
      setOrderedQuestions(shuffleQuestions(questions));
    }
  };

  if (orderedQuestions.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-semibold text-forest-900">{quizTitle}</h3>
          <p className="text-sm text-forest-700">
            {orderedQuestions.length} {orderedQuestions.length === 1 ? 'question' : 'questions'} •
            Instant feedback and clear explanations
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {allowShuffle && orderedQuestions.length > 1 && (
            <button
              type="button"
              onClick={() => handleRetry(true)}
              className="btn-secondary px-3.5 py-2 text-xs"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              Shuffle Questions
            </button>
          )}
          <button
            type="button"
            onClick={() => handleRetry(false)}
            className="btn-subtle px-3 py-2 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {submitted && (
        <div
          role="status"
          className="rounded-xl border border-sage-300 bg-sage-50 p-5 text-forest-900"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-sage-700">
                Quiz Score
              </p>
              <p className="mt-1 font-display text-3xl font-semibold">
                {result.correctCount} / {result.totalQuestions} ({result.scorePercentage}%)
              </p>
              {saveMessage ? (
                <p className="mt-1 text-xs font-medium text-sage-700">{saveMessage}</p>
              ) : !user ? (
                <p className="mt-1 text-xs text-forest-700">
                  Log in optionally if you want to save quiz scores to your progress history.
                </p>
              ) : null}
            </div>
            <button type="button" onClick={() => handleRetry(true)} className="btn-primary">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Try Again
            </button>
          </div>
        </div>
      )}

      <div className="space-y-5">
        {orderedQuestions.map((q, index) => {
          const userAnswer = answers[q.id];
          const showFeedback = Boolean(checkedIds[q.id] || submitted);
          const isCorrect = showFeedback ? evaluateQuestionAnswer(q, userAnswer) : false;

          return (
            <div key={q.id} className="surface-card p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-sage-700">
                  Question {index + 1} • {q.question_type.replace(/_/g, ' ')}
                </span>
                <span className="badge-level">{q.level_code}</span>
              </div>

              {q.passage_or_context && (
                <blockquote className="mb-4 rounded-lg border-l-4 border-sage-400 bg-ivory-100 px-4 py-3 text-sm leading-relaxed text-forest-800">
                  {q.passage_or_context}
                </blockquote>
              )}

              <p className="text-base font-semibold text-forest-900">{q.prompt}</p>

              {/* Question Input UI by Type */}
              <div className="mt-4">
                {q.question_type === 'sentence_correction' ? (
                  <div>
                    <label htmlFor={`input-${q.id}`} className="sr-only">
                      Write the corrected sentence
                    </label>
                    <input
                      id={`input-${q.id}`}
                      type="text"
                      value={typeof userAnswer === 'string' ? userAnswer : ''}
                      onChange={(e) => handleSelectAnswer(q.id, e.target.value)}
                      disabled={submitted}
                      placeholder="Type the corrected sentence here..."
                      className="input-field"
                    />
                  </div>
                ) : q.question_type === 'matching' ? (
                  <MatchingQuestionInput
                    questionId={q.id}
                    pairs={q.options as MatchingPair[]}
                    value={(typeof userAnswer === 'object' ? userAnswer : {}) as Record<string, string>}
                    disabled={submitted}
                    onChange={(next) => handleSelectAnswer(q.id, next)}
                  />
                ) : (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {(q.options as string[]).map((opt) => {
                      const selected = userAnswer === opt;
                      const isRightOpt = String(q.correct_answer) === opt;
                      let stateStyle =
                        'border-ivory-300 bg-ivory-50 text-forest-900 hover:border-sage-400 hover:bg-white';

                      if (showFeedback) {
                        if (isRightOpt) {
                          stateStyle = 'border-sage-600 bg-sage-50 text-forest-900 font-semibold';
                        } else if (selected && !isRightOpt) {
                          stateStyle = 'border-blush-400 bg-blush-50 text-forest-900';
                        }
                      } else if (selected) {
                        stateStyle = 'border-sage-600 bg-sage-50 text-forest-900 font-semibold';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() => handleSelectAnswer(q.id, opt)}
                          aria-pressed={selected}
                          className={`flex items-center justify-between rounded-lg border px-4 py-3 text-left text-sm transition-colors ${stateStyle}`}
                        >
                          <span>{opt}</span>
                          {showFeedback && isRightOpt && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-sage-600" aria-hidden="true" />
                          )}
                          {showFeedback && selected && !isRightOpt && (
                            <XCircle className="h-4 w-4 shrink-0 text-blush-400" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {!submitted && (
                <div className="mt-4 flex items-center justify-end">
                  <button
                    type="button"
                    disabled={!userAnswer}
                    onClick={() => handleCheckSingle(q.id)}
                    className="btn-secondary px-3.5 py-1.5 text-xs"
                  >
                    Check Answer
                  </button>
                </div>
              )}

              {showFeedback && (
                <div
                  className={`mt-4 rounded-lg border px-4 py-3 text-sm ${
                    isCorrect
                      ? 'border-sage-200 bg-sage-50 text-forest-900'
                      : 'border-blush-200 bg-blush-50 text-forest-900'
                  }`}
                >
                  <p className="font-semibold">
                    {isCorrect ? 'Correct!' : 'Not quite right.'}
                    {!isCorrect && typeof q.correct_answer === 'string' && (
                      <span className="ml-1.5 font-normal">
                        Answer: <strong>{q.correct_answer}</strong>
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-forest-800">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="flex justify-end">
          <button type="button" onClick={handleSubmitQuiz} className="btn-primary px-6 py-3">
            Finish & Calculate Score
          </button>
        </div>
      )}
    </div>
  );
}

function MatchingQuestionInput({
  questionId,
  pairs,
  value,
  disabled,
  onChange,
}: {
  questionId: string;
  pairs: MatchingPair[];
  value: Record<string, string>;
  disabled: boolean;
  onChange: (next: Record<string, string>) => void;
}) {
  const rightChoices = useMemo(() => {
    const items = pairs.map((p) => p.right);
    return [...items].sort((a, b) => a.localeCompare(b));
  }, [pairs]);

  return (
    <div className="space-y-3">
      {pairs.map((pair) => (
        <div
          key={pair.left}
          className="flex flex-col gap-2 rounded-lg border border-ivory-300 bg-ivory-50 p-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="text-sm font-semibold text-forest-900">{pair.left}</span>
          <div className="sm:w-72">
            <label htmlFor={`match-${questionId}-${pair.left}`} className="sr-only">
              Match meaning for {pair.left}
            </label>
            <select
              id={`match-${questionId}-${pair.left}`}
              value={value[pair.left] ?? ''}
              disabled={disabled}
              onChange={(e) => onChange({ ...value, [pair.left]: e.target.value })}
              className="input-field bg-white py-2"
            >
              <option value="">Select matching meaning...</option>
              {rightChoices.map((choice) => (
                <option key={choice} value={choice}>
                  {choice}
                </option>
              ))}
            </select>
          </div>
        </div>
      ))}
    </div>
  );
}
