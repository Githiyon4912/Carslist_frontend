import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForgotPassword } from '../hooks/usePassword';
import AppHeader from '../components/layout/AppHeader';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [devLink, setDevLink] = useState('');
  const [error, setError] = useState('');
  const forgot = useForgotPassword();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await forgot.mutateAsync({ email });
      setSent(true);
      if (data.devResetUrl) setDevLink(data.devResetUrl);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not send reset link. Try again.');
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <AppHeader />

      <main className="mx-auto max-w-md px-4 py-10 sm:px-6 sm:py-16">
        <h1 className="font-display text-3xl font-bold text-ink">Forgot password?</h1>
        <p className="mt-2 text-ink-muted">
          Reset your <strong>CarAdvisor sign-in password</strong> (the one you use on
          the login page). This does not change MongoDB or any database settings.
        </p>

        {sent ? (
          <div className="mt-8 space-y-4">
            <p className="rounded-xl border border-success/30 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              If an account exists for that email, a reset link has been sent. Check your
              inbox.
            </p>
            {devLink && (
              <div className="rounded-xl border border-accent/30 bg-accent-soft px-4 py-3 text-sm">
                <p className="font-medium text-ink">Dev mode — no email configured:</p>
                <a href={devLink} className="mt-2 block break-all text-accent hover:underline">
                  Open reset link
                </a>
              </div>
            )}
            <Link to="/login" className="inline-block text-sm font-medium text-accent hover:underline">
              ← Back to sign in
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-ink">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
              disabled={forgot.isPending}
              className="w-full rounded-xl bg-accent py-3 text-sm font-bold text-white shadow-md shadow-blue-500/25 hover:bg-accent-hover disabled:opacity-50"
            >
              {forgot.isPending ? 'Sending…' : 'Send reset link'}
            </button>

            <p className="text-center">
              <Link to="/login" className="text-sm text-ink-muted hover:text-accent">
                ← Back to sign in
              </Link>
            </p>
          </form>
        )}
      </main>
    </div>
  );
}
