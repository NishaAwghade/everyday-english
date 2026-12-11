import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AlertBanner } from '../components/StateFeedback';
import { useAuth } from '../context/AuthContext';
import type { LevelCode } from '../types/database';

type AuthMode = 'login' | 'register' | 'forgot';

export function AuthPage() {
  const [searchParams] = useSearchParams();
  const initialMode: AuthMode =
    searchParams.get('mode') === 'register'
      ? 'register'
      : searchParams.get('mode') === 'forgot'
      ? 'forgot'
      : 'login';

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [level, setLevel] = useState<LevelCode>('A1');
  const [goal, setGoal] = useState('Everyday communication');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

  const { signIn, signUp, sendPasswordReset, isConfigured } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!email.trim()) {
      setFeedback({ type: 'error', text: 'Please enter your email address.' });
      return;
    }

    setSubmitting(true);
    if (mode === 'login') {
      const { error } = await signIn(email.trim(), password);
      setSubmitting(false);
      if (error) {
        setFeedback({ type: 'error', text: error });
      } else {
        navigate('/progress');
      }
      return;
    }

    if (mode === 'register') {
      if (password.length < 6) {
        setSubmitting(false);
        setFeedback({ type: 'error', text: 'Password must be at least 6 characters.' });
        return;
      }
      const { error, needsEmailConfirmation } = await signUp({
        email: email.trim(),
        password,
        fullName: fullName.trim(),
        currentLevel: level,
        learningGoal: goal.trim(),
      });
      setSubmitting(false);
      if (error) {
        setFeedback({ type: 'error', text: error });
      } else if (needsEmailConfirmation) {
        setFeedback({
          type: 'success',
          text: 'Account created! Please check your email inbox to confirm your address before logging in.',
        });
      } else {
        navigate('/progress');
      }
      return;
    }

    const { error } = await sendPasswordReset(email.trim());
    setSubmitting(false);
    if (error) {
      setFeedback({ type: 'error', text: error });
    } else {
      setFeedback({
        type: 'success',
        text: 'If an account matches that email, a password reset link has been sent.',
      });
    }
  };

  return (
    <div className="container-page py-10">
      <PageMeta
        title={mode === 'register' ? 'Create Account' : mode === 'forgot' ? 'Reset Password' : 'Log In'}
        description="Sign in or create an optional Everyday English learner account."
      />
      <Breadcrumbs items={[{ label: 'Account' }]} />

      <div className="mx-auto max-w-md surface-card p-6 sm:p-8">
        <div className="mb-6 flex rounded-lg border border-ivory-300 bg-ivory-50 p-1 text-sm font-medium">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setFeedback(null);
            }}
            className={`flex-1 rounded-md py-2 transition-colors ${
              mode === 'login' ? 'bg-white font-semibold text-forest-900 shadow-subtle' : 'text-forest-700'
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setFeedback(null);
            }}
            className={`flex-1 rounded-md py-2 transition-colors ${
              mode === 'register'
                ? 'bg-white font-semibold text-forest-900 shadow-subtle'
                : 'text-forest-700'
            }`}
          >
            Create Account
          </button>
        </div>

        <h1 className="font-display text-2xl font-semibold text-forest-900">
          {mode === 'login'
            ? 'Welcome back'
            : mode === 'register'
            ? 'Create your free account'
            : 'Reset your password'}
        </h1>
        <p className="mt-1 text-sm text-forest-700">
          {mode === 'forgot'
            ? 'Enter your email address and we will send you a password reset link.'
            : 'Registration is optional. Use an account to save words and track your progress.'}
        </p>

        {!isConfigured && (
          <div className="mt-4">
            <AlertBanner
              variant="info"
              message="Authentication requires Supabase environment variables (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY)."
            />
          </div>
        )}

        {feedback && (
          <div className="mt-4">
            <AlertBanner variant={feedback.type} message={feedback.text} />
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {mode === 'register' && (
            <>
              <div>
                <label htmlFor="auth-fullname" className="mb-1 block text-xs font-semibold text-forest-800">
                  Full Name
                </label>
                <input
                  id="auth-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  className="input-field"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="auth-level" className="mb-1 block text-xs font-semibold text-forest-800">
                    Starting Level
                  </label>
                  <select
                    id="auth-level"
                    value={level}
                    onChange={(e) => setLevel(e.target.value as LevelCode)}
                    className="input-field"
                  >
                    <option value="A1">A1 — Beginner</option>
                    <option value="A2">A2 — Elementary</option>
                    <option value="B1">B1 — Intermediate</option>
                    <option value="B2">B2 — Upper Int.</option>
                    <option value="C1">C1 — Advanced</option>
                    <option value="C2">C2 — Proficient</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="auth-goal" className="mb-1 block text-xs font-semibold text-forest-800">
                    Learning Goal
                  </label>
                  <input
                    id="auth-goal"
                    type="text"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label htmlFor="auth-email" className="mb-1 block text-xs font-semibold text-forest-800">
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="input-field"
            />
          </div>

          {mode !== 'forgot' && (
            <div>
              <label htmlFor="auth-password" className="mb-1 block text-xs font-semibold text-forest-800">
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="input-field"
              />
            </div>
          )}

          <button type="submit" disabled={submitting} className="btn-primary w-full py-2.5">
            {submitting
              ? 'Please wait...'
              : mode === 'login'
              ? 'Log In'
              : mode === 'register'
              ? 'Create Account'
              : 'Send Reset Link'}
          </button>
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-ivory-200 pt-4 text-xs text-forest-700">
          {mode !== 'forgot' ? (
            <button
              type="button"
              onClick={() => {
                setMode('forgot');
                setFeedback(null);
              }}
              className="font-medium text-sage-700 hover:underline"
            >
              Forgot your password?
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setFeedback(null);
              }}
              className="font-medium text-sage-700 hover:underline"
            >
              Back to Log In
            </button>
          )}
          <Link to="/learn" className="hover:underline">
            Explore as guest →
          </Link>
        </div>
      </div>
    </div>
  );
}
