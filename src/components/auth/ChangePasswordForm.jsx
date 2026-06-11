import { useState } from 'react';
import { useChangePassword } from '../../hooks/usePassword';

export default function ChangePasswordForm({ embedded = false }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const change = useChangePassword();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPassword !== confirm) {
      setError('New passwords do not match');
      return;
    }

    if (currentPassword === newPassword) {
      setError('New password must be different from current password');
      return;
    }

    try {
      await change.mutateAsync({ currentPassword, newPassword });
      setSuccess('Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirm('');
    } catch (err) {
      setError(err.response?.data?.error || 'Could not change password');
    }
  };

  return (
    <form
      id="password"
      onSubmit={handleSubmit}
      className={`space-y-4 ${embedded ? '' : 'border-t border-border pt-6'}`}
    >
      <h2 className="font-display text-lg font-bold text-ink">Change password</h2>
      {!embedded && (
        <p className="text-sm text-ink-muted">
          Update your CarAdvisor login password only — not MongoDB or server settings.
        </p>
      )}

      <div>
        <label htmlFor="current" className="block text-sm font-medium text-ink">
          Current password
        </label>
        <input
          id="current"
          type="password"
          required
          autoComplete="current-password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-ink outline-none focus:border-accent"
        />
      </div>
      <div>
        <label htmlFor="new" className="block text-sm font-medium text-ink">
          New password
        </label>
        <input
          id="new"
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-ink outline-none focus:border-accent"
        />
      </div>
      <div>
        <label htmlFor="confirmNew" className="block text-sm font-medium text-ink">
          Confirm new password
        </label>
        <input
          id="confirmNew"
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-ink outline-none focus:border-accent"
        />
      </div>

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
      {success && (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-800">
          {success}
        </p>
      )}

      <button
        type="submit"
        disabled={change.isPending}
        className="rounded-xl border border-accent bg-accent-soft px-5 py-2.5 text-sm font-bold text-accent hover:bg-accent hover:text-white disabled:opacity-50"
      >
        {change.isPending ? 'Updating…' : 'Update password'}
      </button>
    </form>
  );
}
