import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Bookmark, BookOpen, CheckCircle2, Flame } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AlertBanner, LoadingState } from '../components/StateFeedback';
import { useAuth } from '../context/AuthContext';
import {
  fetchLessons,
  fetchUserDashboardData,
  fetchVocabulary,
} from '../services/dataService';
import type {
  Lesson,
  LevelCode,
  QuizAttempt,
  SavedLesson,
  SavedVocabulary,
  UserProgress,
  VocabularyItem,
} from '../types/database';

export function ProgressPage() {
  const { user, profile, updateProfile, loading: authLoading } = useAuth();

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [vocab, setVocab] = useState<VocabularyItem[]>([]);
  const [progress, setProgress] = useState<UserProgress[]>([]);
  const [savedLessons, setSavedLessons] = useState<SavedLesson[]>([]);
  const [savedVocab, setSavedVocab] = useState<SavedVocabulary[]>([]);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [loading, setLoading] = useState(true);

  const [fullName, setFullName] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [level, setLevel] = useState<LevelCode>('A1');
  const [goal, setGoal] = useState('');
  const [profileMsg, setProfileMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  useEffect(() => {
    Promise.all([fetchLessons(), fetchVocabulary()]).then(([les, voc]) => {
      setLessons(les);
      setVocab(voc);
    });
  }, []);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || '');
      setDisplayName(profile.display_name || '');
      setLevel(profile.current_level || 'A1');
      setGoal(profile.learning_goal || 'Everyday communication');
    }
  }, [profile]);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    fetchUserDashboardData(user.id).then((data) => {
      setProgress(data.progress);
      setSavedLessons(data.savedLessons);
      setSavedVocab(data.savedVocabulary);
      setAttempts(data.quizAttempts);
      setLoading(false);
    });
  }, [user]);

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg(null);
    const { error } = await updateProfile({
      full_name: fullName.trim(),
      display_name: displayName.trim(),
      current_level: level,
      learning_goal: goal.trim(),
    });
    if (error) {
      setProfileMsg({ type: 'error', text: error });
    } else {
      setProfileMsg({ type: 'success', text: 'Profile updated successfully.' });
    }
  };

  if (authLoading || loading) {
    return (
      <div className="container-page py-10">
        <LoadingState message="Loading your learning progress..." />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container-page py-12">
        <PageMeta title="My Progress" description="Track completed lessons, quiz scores, and saved words." />
        <Breadcrumbs items={[{ label: 'My Progress' }]} />

        <div className="mx-auto max-w-2xl surface-card p-8 text-center">
          <h1 className="font-display text-3xl font-semibold text-forest-900">
            Track Your Everyday English Progress
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-forest-700">
            Registration is completely optional — you can read every lesson and take every quiz as a
            visitor. Create a free account whenever you want to save vocabulary words, bookmark
            lessons, track your learning streak, and view past quiz scores.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/auth?mode=register" className="btn-primary">
              Create Free Account
            </Link>
            <Link to="/auth" className="btn-secondary">
              Log In
            </Link>
            <Link to="/learn" className="btn-subtle">
              Continue Exploring Lessons
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const completedIds = new Set(
    progress.filter((p) => p.status === 'completed').map((p) => p.lesson_id)
  );
  const completedLessons = lessons.filter((l) => completedIds.has(l.id));
  const nextRecommended = lessons.find((l) => !completedIds.has(l.id)) ?? lessons[0];
  const overallPercent =
    lessons.length === 0 ? 0 : Math.round((completedLessons.length / lessons.length) * 100);
  const bookmarkedLessonItems = lessons.filter((l) =>
    savedLessons.some((s) => s.lesson_id === l.id)
  );
  const savedVocabItems = vocab.filter((v) =>
    savedVocab.some((s) => s.vocabulary_id === v.id)
  );

  return (
    <div className="container-page py-10">
      <PageMeta title="My Progress" description="View your completed lessons, quiz scores, streak, and saved vocabulary." />
      <Breadcrumbs items={[{ label: 'My Progress' }]} />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
            Welcome back, {profile?.display_name || user.email?.split('@')[0]}
          </h1>
          <p className="mt-1.5 text-sm text-forest-700">
            Current level: <strong>{profile?.current_level || 'A1'}</strong> • Goal:{' '}
            {profile?.learning_goal || 'Everyday communication'}
          </p>
        </div>
        {nextRecommended && (
          <Link to={`/lessons/${nextRecommended.slug}`} className="btn-primary">
            Continue Learning: {nextRecommended.title}
          </Link>
        )}
      </div>

      {/* Summary Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="surface-card p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sage-700">
            <Flame className="h-4 w-4 text-blush-400" aria-hidden="true" />
            Learning Streak
          </div>
          <p className="mt-2 font-display text-3xl font-semibold text-forest-900">
            {profile?.streak_count ?? 0} {(profile?.streak_count ?? 0) === 1 ? 'day' : 'days'}
          </p>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sage-700">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Completed Lessons
          </div>
          <p className="mt-2 font-display text-3xl font-semibold text-forest-900">
            {completedLessons.length} / {lessons.length}
          </p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-ivory-200">
            <div
              className="h-full bg-sage-600 transition-all"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sage-700">
            <Award className="h-4 w-4" aria-hidden="true" />
            Quizzes Completed
          </div>
          <p className="mt-2 font-display text-3xl font-semibold text-forest-900">
            {attempts.length}
          </p>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sage-700">
            <Bookmark className="h-4 w-4" aria-hidden="true" />
            Saved Vocabulary
          </div>
          <p className="mt-2 font-display text-3xl font-semibold text-forest-900">
            {savedVocabItems.length} words
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Left Column: Lessons, Quiz History, Saved Vocabulary */}
        <div className="space-y-6 lg:col-span-7">
          <section className="surface-card p-6">
            <h2 className="font-display text-2xl font-semibold text-forest-900">
              Completed & Bookmarked Lessons
            </h2>
            {completedLessons.length === 0 && bookmarkedLessonItems.length === 0 ? (
              <p className="mt-3 text-sm text-forest-700">
                You haven’t marked any lessons completed or bookmarked yet.{' '}
                <Link to="/learn" className="font-semibold text-sage-700 hover:underline">
                  Explore lessons
                </Link>
                .
              </p>
            ) : (
              <div className="mt-4 space-y-2.5">
                {completedLessons.map((l) => (
                  <Link
                    key={`comp-${l.id}`}
                    to={`/lessons/${l.slug}`}
                    className="flex items-center justify-between rounded-lg border border-ivory-200 bg-ivory-50 px-4 py-2.5 text-sm hover:border-sage-300"
                  >
                    <span className="font-medium text-forest-900">{l.title}</span>
                    <span className="badge-level">Completed</span>
                  </Link>
                ))}
                {bookmarkedLessonItems.map((l) => (
                  <Link
                    key={`saved-${l.id}`}
                    to={`/lessons/${l.slug}`}
                    className="flex items-center justify-between rounded-lg border border-ivory-200 bg-white px-4 py-2.5 text-sm hover:border-sage-300"
                  >
                    <span className="inline-flex items-center gap-2 font-medium text-forest-900">
                      <BookOpen className="h-4 w-4 text-sage-600" aria-hidden="true" />
                      {l.title}
                    </span>
                    <span className="badge-accent">Saved</span>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section className="surface-card p-6">
            <h2 className="font-display text-2xl font-semibold text-forest-900">
              Saved Vocabulary
            </h2>
            {savedVocabItems.length === 0 ? (
              <p className="mt-3 text-sm text-forest-700">
                Save words in the{' '}
                <Link to="/vocabulary" className="font-semibold text-sage-700 hover:underline">
                  Vocabulary Builder
                </Link>{' '}
                to build your personal revision list.
              </p>
            ) : (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {savedVocabItems.map((v) => (
                  <div key={v.id} className="rounded-lg border border-ivory-200 bg-ivory-50 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg font-semibold text-forest-900">
                        {v.word}
                      </span>
                      <span className="badge-level">{v.level_code}</span>
                    </div>
                    <p className="mt-1 text-xs text-forest-700">{v.simple_definition}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="surface-card p-6">
            <h2 className="font-display text-2xl font-semibold text-forest-900">
              Quiz History
            </h2>
            {attempts.length === 0 ? (
              <p className="mt-3 text-sm text-forest-700">
                Complete any quiz in{' '}
                <Link to="/practice" className="font-semibold text-sage-700 hover:underline">
                  Practice & Quizzes
                </Link>{' '}
                to record your score here.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-ivory-200">
                {attempts.slice(0, 10).map((att) => (
                  <div key={att.id} className="flex items-center justify-between py-3 text-sm">
                    <div>
                      <p className="font-medium text-forest-900">{att.quiz_title}</p>
                      <p className="text-xs text-forest-700">
                        {new Date(att.completed_at).toLocaleString()}
                      </p>
                    </div>
                    <span className="font-semibold text-sage-700">
                      {att.correct_count}/{att.total_questions} ({att.score_percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Profile Settings */}
        <div className="lg:col-span-5">
          <section className="surface-card p-6">
            <h2 className="font-display text-2xl font-semibold text-forest-900">
              Edit Profile
            </h2>
            <p className="mt-1 text-xs text-forest-700">
              Signed in as {user.email}
            </p>

            {profileMsg && (
              <div className="mt-4">
                <AlertBanner variant={profileMsg.type} message={profileMsg.text} />
              </div>
            )}

            <form onSubmit={handleProfileSave} className="mt-5 space-y-4">
              <div>
                <label htmlFor="prof-fullname" className="mb-1 block text-xs font-semibold text-forest-800">
                  Full Name
                </label>
                <input
                  id="prof-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="prof-displayname" className="mb-1 block text-xs font-semibold text-forest-800">
                  Display Name
                </label>
                <input
                  id="prof-displayname"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="prof-level" className="mb-1 block text-xs font-semibold text-forest-800">
                  Current English Level
                </label>
                <select
                  id="prof-level"
                  value={level}
                  onChange={(e) => setLevel(e.target.value as LevelCode)}
                  className="input-field"
                >
                  <option value="A1">A1 — Beginner</option>
                  <option value="A2">A2 — Elementary</option>
                  <option value="B1">B1 — Intermediate</option>
                  <option value="B2">B2 — Upper Intermediate</option>
                  <option value="C1">C1 — Advanced</option>
                  <option value="C2">C2 — Proficient</option>
                </select>
              </div>

              <div>
                <label htmlFor="prof-goal" className="mb-1 block text-xs font-semibold text-forest-800">
                  Learning Goal
                </label>
                <input
                  id="prof-goal"
                  type="text"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="e.g., Job interviews, travel, confident speaking"
                  className="input-field"
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                Save Profile Changes
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
