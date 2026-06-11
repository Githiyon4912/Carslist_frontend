import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useResetPassword } from '../hooks/usePassword';
import AppHeader from '../components/layout/AppHeader';

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const reset = useResetPassword();
  const navigate = useNavigate();

  useEffect(() => {
    if (!success) return;
    const timer = setTimeout(() => {
      navigate('/login', {
        replace: true,
        state: { message: 'Password updated. Please sign in with your new password.' },
      });
    }, 2000);
    return () => clearTimeout(timer);
  }, [success, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }

    if (!token) {
      setError('Invalid reset link. Request a new one.');
      return;
    }

    try {
      await reset.mutateAsync({ token, password });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not reset password. Try again.');
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-surface">
        <AppHeader />
        <main className="mx-auto max-w-md px-4 py-16 text-center sm:px-6">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-10">
            <p className="text-4xl">✓</p>
            <h1 className="mt-4 font-display text-2xl font-bold text-ink">
              Password updated
            </h1>
            <p className="mt-2 text-ink-muted">
              Redirecting you to sign in…
            </p>
            <Link
              to="/login"
              state={{ message: 'Password updated. Please sign in with your new password.' }}
              className="mt-6 inline-flex rounded-xl bg-accent px-6 py-3 text-sm font-bold text-white hover:bg-accent-hover"
            >
              Go to sign in now
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <AppHeader />

      <main className="mx-auto max-w-md px-4 py-10 sm:px-6 sm:py-16">
        <h1 className="font-display text-3xl font-bold text-ink">Set new password</h1>
        <p className="mt-2 text-ink-muted">Choose a strong password with at least 6 characters.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-ink">
              New password
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-surface-elevated px-4 py-3 text-ink outline-none focus:border-accent"
            />
          </div>
          <div>
            <label htmlFor="confirm" className="block text-sm font-medium text-ink">
              Confirm password
            </label>
            <input
              id="confirm"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-surface-elevated px-4 py-3 text-ink outline-none focus:border-accent"
            />
          </div>

          {error && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={reset.isPending}
            className="w-full rounded-xl bg-accent py-3 text-sm font-bold text-white shadow-md shadow-blue-500/25 hover:bg-accent-hover disabled:opacity-50"
          >
            {reset.isPending ? 'Updating…' : 'Update password'}
          </button>

          <p className="text-center">
            <Link to="/login" className="text-sm text-accent hover:underline">
              Back to sign in
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}
