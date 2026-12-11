import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Clock,
  Volume2,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AlertBanner, EmptyState, LoadingState } from '../components/StateFeedback';
import { AudioDialoguePlayer, DictationExercise } from '../components/AudioDialoguePlayer';
import { InteractiveQuizRunner } from '../components/InteractiveQuizRunner';
import {
  fetchLessonDetail,
  fetchUserDashboardData,
  markLessonProgress,
  toggleSavedLesson,
} from '../services/dataService';
import { useAuth } from '../context/AuthContext';
import type { Lesson, LessonContentSection, QuizQuestion } from '../types/database';
import { isSpeechSupported, speakText } from '../utils/speech';

export function LessonDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { user } = useAuth();

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [sections, setSections] = useState<LessonContentSection[]>([]);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);

  const [isCompleted, setIsCompleted] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [writingDraft, setWritingDraft] = useState('');

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setFeedback(null);
    fetchLessonDetail(slug).then(({ lesson: les, sections: secs, questions: qs }) => {
      setLesson(les);
      setSections(secs);
      setQuestions(qs);
      setLoading(false);
    });
  }, [slug]);

  useEffect(() => {
    if (!user || !lesson) return;
    fetchUserDashboardData(user.id).then(({ progress, savedLessons }) => {
      setIsCompleted(
        progress.some((p) => p.lesson_id === lesson.id && p.status === 'completed')
      );
      setIsSaved(savedLessons.some((s) => s.lesson_id === lesson.id));
    });
  }, [user, lesson]);

  const handleMarkCompleted = async () => {
    if (!user || !lesson) return;
    const { error } = await markLessonProgress(user.id, lesson.id, 'completed');
    if (error) {
      setFeedback({ type: 'error', text: error });
    } else {
      setIsCompleted(true);
      setFeedback({ type: 'success', text: 'Lesson marked as completed and added to My Progress.' });
    }
  };

  const handleToggleSave = async () => {
    if (!user || !lesson) return;
    const res = await toggleSavedLesson(user.id, lesson.id, isSaved);
    if (res.error) {
      setFeedback({ type: 'error', text: res.error });
    } else {
      setIsSaved(res.saved);
      setFeedback({
        type: 'success',
        text: res.saved ? 'Lesson bookmarked to My Progress.' : 'Bookmark removed.',
      });
    }
  };

  if (loading) {
    return (
      <div className="container-page py-10">
        <LoadingState message="Loading lesson..." />
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="container-page py-10">
        <EmptyState
          title="Lesson not found"
          description="This lesson may have been moved or unpublished."
          action={
            <Link to="/learn" className="btn-primary">
              Browse all lessons
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <PageMeta title={lesson.title} description={lesson.summary} />
      <Breadcrumbs
        items={[
          {
            label: lesson.category_slug.charAt(0).toUpperCase() + lesson.category_slug.slice(1),
            to: `/${lesson.category_slug}`,
          },
          { label: lesson.title },
        ]}
      />

      {/* Lesson Header */}
      <header className="surface-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-level">
              {lesson.level_code} • {lesson.difficulty}
            </span>
            <span className="badge-accent capitalize">{lesson.category_slug}</span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-forest-700">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {lesson.estimated_minutes} min study
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {user ? (
              <>
                <button type="button" onClick={handleToggleSave} className="btn-secondary px-3.5 py-2 text-xs">
                  <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                  {isSaved ? 'Bookmarked' : 'Bookmark'}
                </button>
                <button
                  type="button"
                  onClick={handleMarkCompleted}
                  disabled={isCompleted}
                  className="btn-primary px-4 py-2 text-xs"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {isCompleted ? 'Completed' : 'Mark as Completed'}
                </button>
              </>
            ) : (
              <Link to="/auth" className="btn-secondary px-3.5 py-2 text-xs">
                Log in to save progress
              </Link>
            )}
          </div>
        </div>

        <h1 className="mt-4 font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
          {lesson.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-forest-700">
          {lesson.summary}
        </p>

        {feedback && (
          <div className="mt-4">
            <AlertBanner variant={feedback.type} message={feedback.text} />
          </div>
        )}
      </header>

      {/* Lesson Sections */}
      <div className="mt-8 space-y-6">
        {sections.map((section) => (
          <section key={section.id} className="surface-card p-6 sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-forest-900">
              {section.heading}
            </h2>

            {/* Rules list */}
            {section.section_type === 'rules' &&
            Array.isArray(section.structured_data?.items) ? (
              <ul className="mt-4 space-y-2.5">
                {(section.structured_data.items as string[]).map((rule, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-lg border border-ivory-200 bg-ivory-50 px-4 py-3 text-sm leading-relaxed text-forest-900"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-600 text-xs font-semibold text-white">
                      {i + 1}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            ) : section.section_type === 'examples' &&
              Array.isArray(section.structured_data?.examples) ? (
              <div className="mt-4 space-y-3">
                {(section.structured_data.examples as { sentence: string; note: string }[]).map(
                  (ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-3 rounded-lg border border-sage-200 bg-sage-50/60 p-4"
                    >
                      <div>
                        <p className="text-base font-semibold text-forest-900">{ex.sentence}</p>
                        <p className="mt-1 text-sm text-forest-700">{ex.note}</p>
                      </div>
                      {isSpeechSupported() && (
                        <button
                          type="button"
                          onClick={() => speakText(ex.sentence)}
                          aria-label={`Listen to example: ${ex.sentence}`}
                          className="shrink-0 rounded-lg border border-sage-200 bg-white p-2 text-sage-700 hover:bg-sage-100"
                        >
                          <Volume2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  )
                )}
              </div>
            ) : section.section_type === 'mistakes' &&
              Array.isArray(section.structured_data?.mistakes) ? (
              <div className="mt-4 space-y-4">
                {(
                  section.structured_data.mistakes as {
                    wrong: string;
                    right: string;
                    why: string;
                  }[]
                ).map((m, i) => (
                  <div key={i} className="rounded-xl border border-ivory-300 bg-ivory-50 p-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-lg border border-blush-200 bg-blush-50 p-3">
                        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest-900">
                          <AlertTriangle className="h-3.5 w-3.5 text-blush-400" aria-hidden="true" />
                          Common Mistake
                        </p>
                        <p className="mt-1 text-sm text-forest-900 line-through decoration-blush-400">
                          {m.wrong}
                        </p>
                      </div>
                      <div className="rounded-lg border border-sage-200 bg-sage-50 p-3">
                        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sage-700">
                          <CheckCircle2 className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
                          Natural & Correct
                        </p>
                        <p className="mt-1 text-sm font-semibold text-forest-900">{m.right}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-forest-700">
                      <strong className="text-forest-900">Why: </strong>
                      {m.why}
                    </p>
                  </div>
                ))}
              </div>
            ) : section.section_type === 'dialogue' &&
              Array.isArray(section.structured_data?.dialogue) ? (
              <div className="mt-4 space-y-3">
                <p className="text-sm text-forest-700">{section.body_markdown}</p>
                <AudioDialoguePlayer
                  title="Conversation Practice"
                  lines={(
                    section.structured_data.dialogue as { speaker: string; line: string }[]
                  ).map((d) => ({ speaker: d.speaker, text: d.line }))}
                />
              </div>
            ) : section.section_type === 'passage' ? (
              <div className="mt-4 space-y-5">
                {isSpeechSupported() && (
                  <button
                    type="button"
                    onClick={() => speakText(section.body_markdown, { rate: 0.92 })}
                    className="btn-secondary px-3.5 py-2 text-xs"
                  >
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                    Listen to Passage
                  </button>
                )}
                <div className="space-y-4 rounded-xl border border-ivory-200 bg-ivory-50 p-5 text-base leading-relaxed text-forest-900">
                  {section.body_markdown.split('\n\n').map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                {Array.isArray(section.structured_data?.glossary) && (
                  <div>
                    <h3 className="font-display text-xl font-semibold text-forest-900">
                      Vocabulary Notes
                    </h3>
                    <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                      {(
                        section.structured_data.glossary as { word: string; meaning: string }[]
                      ).map((g) => (
                        <div
                          key={g.word}
                          className="rounded-lg border border-ivory-300 bg-white p-3.5"
                        >
                          <dt className="text-sm font-semibold text-sage-700">{g.word}</dt>
                          <dd className="mt-1 text-sm text-forest-800">{g.meaning}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>
            ) : section.section_type === 'writing_guide' ? (
              <div className="mt-4 space-y-5">
                <div className="space-y-2 text-sm leading-relaxed text-forest-800">
                  {section.body_markdown.split('\n').map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>
                {typeof section.structured_data?.template === 'string' && (
                  <div className="rounded-lg border border-sage-200 bg-sage-50/70 p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-sage-700">
                      Reusable Structure Template
                    </h3>
                    <pre className="mt-2 whitespace-pre-wrap font-sans text-sm text-forest-900">
                      {section.structured_data.template}
                    </pre>
                  </div>
                )}
                {typeof section.structured_data?.modelText === 'string' && (
                  <div className="rounded-lg border border-ivory-300 bg-ivory-50 p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-forest-700">
                      Model Example
                    </h3>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-forest-900">
                      {section.structured_data.modelText}
                    </p>
                  </div>
                )}
                <div className="rounded-lg border border-ivory-300 bg-white p-4">
                  <label
                    htmlFor="writing-practice-box"
                    className="block text-sm font-semibold text-forest-900"
                  >
                    Practise Writing Your Own Version
                  </label>
                  <textarea
                    id="writing-practice-box"
                    rows={5}
                    value={writingDraft}
                    onChange={(e) => setWritingDraft(e.target.value)}
                    placeholder="Draft your sentences, email, or paragraph here using the structure above..."
                    className="input-field mt-2"
                  />
                  <p className="mt-2 text-xs text-forest-700">
                    Word count: {writingDraft.trim() ? writingDraft.trim().split(/\s+/).length : 0}
                  </p>
                </div>
              </div>
            ) : section.section_type === 'audio_script' ? (
              <div className="mt-4 space-y-5">
                <p className="text-sm text-forest-700">{section.body_markdown}</p>
                {Array.isArray(section.structured_data?.audioLines) && (
                  <AudioDialoguePlayer
                    title="Listening Track"
                    hideTranscriptInitially
                    lines={
                      section.structured_data.audioLines as { speaker: string; text: string }[]
                    }
                  />
                )}
                {Array.isArray(section.structured_data?.dictationSentences) && (
                  <DictationExercise
                    sentences={section.structured_data.dictationSentences as string[]}
                  />
                )}
              </div>
            ) : (
              <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-forest-800">
                {section.body_markdown.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            )}
          </section>
        ))}

        {/* Practice Questions embedded inside lesson */}
        {questions.length > 0 && (
          <section className="surface-card p-6 sm:p-7">
            <InteractiveQuizRunner
              questions={questions}
              quizTitle="Lesson Practice Check"
              categorySlug={lesson.category_slug}
              levelCode={lesson.level_code}
              lessonId={lesson.id}
              allowShuffle={false}
            />
          </section>
        )}
      </div>
    </div>
  );
}
