import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { AlertBanner } from '../components/StateFeedback';
import { useAuth } from '../context/AuthContext';

export function ResetPasswordPage() {
  const { updatePassword } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (password.length < 6) {
      setFeedback({ type: 'error', text: 'New password must be at least 6 characters.' });
      return;
    }
    if (password !== confirm) {
      setFeedback({ type: 'error', text: 'Passwords do not match.' });
      return;
    }

    setSubmitting(true);
    const { error } = await updatePassword(password);
    setSubmitting(false);
    if (error) {
      setFeedback({ type: 'error', text: error });
    } else {
      setFeedback({ type: 'success', text: 'Password updated! Redirecting to My Progress...' });
      setTimeout(() => navigate('/progress'), 1200);
    }
  };

  return (
    <div className="container-page py-12">
      <PageMeta title="Set New Password" />
      <div className="mx-auto max-w-md surface-card p-6 sm:p-8">
        <h1 className="font-display text-2xl font-semibold text-forest-900">Set New Password</h1>
        <p className="mt-1 text-sm text-forest-700">
          Choose a new password for your Everyday English account.
        </p>

        {feedback && (
          <div className="mt-4">
            <AlertBanner variant={feedback.type} message={feedback.text} />
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="new-pw" className="mb-1 block text-xs font-semibold text-forest-800">
              New Password
            </label>
            <input
              id="new-pw"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="confirm-pw" className="mb-1 block text-xs font-semibold text-forest-800">
              Confirm Password
            </label>
            <input
              id="confirm-pw"
              type="password"
              required
              minLength={6}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="input-field"
            />
          </div>
          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? 'Updating...' : 'Update Password'}
          </button>
        </form>

        <div className="mt-4 text-center text-xs">
          <Link to="/auth" className="text-sage-700 hover:underline">
            Return to Log In
          </Link>
        </div>
      </div>
    </div>
  );
}
