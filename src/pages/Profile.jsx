import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useSavedShortlists } from '../hooks/useSaveShortlist';
import AppHeader from '../components/layout/AppHeader';
import ChangePasswordForm from '../components/auth/ChangePasswordForm';

function getInitials(name, email) {
  if (name?.trim()) return name.trim().slice(0, 2).toUpperCase();
  if (!email) return '?';
  return email.split('@')[0].slice(0, 2).toUpperCase();
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function Profile() {
  const location = useLocation();
  const { user, meQuery, logout, updateProfile, isUpdatingProfile } = useAuth();
  const { data: lists = [] } = useSavedShortlists();
  const profile = meQuery.data ?? user;

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [nameSuccess, setNameSuccess] = useState('');

  useEffect(() => {
    setName(profile?.name || '');
  }, [profile?.name]);

  useEffect(() => {
    if (location.hash === '#password' || location.search.includes('edit=1')) {
      setIsEditing(true);
    }
  }, [location.hash, location.search]);

  const displayName = profile?.name?.trim() || 'CarAdvisor user';

  const handleSaveName = async (e) => {
    e.preventDefault();
    setNameError('');
    setNameSuccess('');
    if (!name.trim()) {
      setNameError('Name is required');
      return;
    }
    try {
      await updateProfile({ name: name.trim() });
      setNameSuccess('Profile updated');
      setTimeout(() => setIsEditing(false), 800);
    } catch (err) {
      setNameError(err.response?.data?.error || 'Could not update profile');
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <AppHeader />

      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="card-shine overflow-hidden rounded-2xl border border-border bg-surface-elevated">
          <div className="hero-gradient px-6 py-8 text-white sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-2xl font-bold backdrop-blur">
                  {getInitials(profile?.name, profile?.email)}
                </span>
                <div className="min-w-0">
                  <h1 className="font-display text-2xl font-bold">{displayName}</h1>
                  <p className="truncate text-blue-100">{profile?.email}</p>
                </div>
              </div>
              {!isEditing && (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="shrink-0 rounded-xl bg-white/20 px-4 py-2 text-sm font-bold backdrop-blur transition hover:bg-white/30"
                >
                  Edit profile
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4 p-6 sm:p-8">
            {!isEditing ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-accent-soft/50 px-4 py-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                    Name
                  </p>
                  <p className="mt-1 font-semibold text-ink">{displayName}</p>
                </div>
                <div className="rounded-xl bg-accent-soft/50 px-4 py-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                    Email
                  </p>
                  <p className="mt-1 truncate font-semibold text-ink">{profile?.email}</p>
                </div>
                <div className="rounded-xl bg-accent-soft/50 px-4 py-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                    Member since
                  </p>
                  <p className="mt-1 font-semibold text-ink">
                    {formatDate(profile?.createdAt)}
                  </p>
                </div>
                <div className="rounded-xl bg-accent-soft/50 px-4 py-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                    Saved shortlists
                  </p>
                  <p className="mt-1 font-semibold text-ink">{lists.length} lists</p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <form onSubmit={handleSaveName} className="space-y-4">
                  <h2 className="font-display text-lg font-bold text-ink">Edit profile</h2>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-ink">
                      Full name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-ink outline-none focus:border-accent"
                      placeholder="Your name"
                    />
                  </div>
                  {nameError && (
                    <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
                      {nameError}
                    </p>
                  )}
                  {nameSuccess && (
                    <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-800">
                      {nameSuccess}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={isUpdatingProfile}
                      className="rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white hover:bg-accent-hover disabled:opacity-50"
                    >
                      {isUpdatingProfile ? 'Saving…' : 'Save name'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(false);
                        setName(profile?.name || '');
                        setNameError('');
                        setNameSuccess('');
                      }}
                      className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-ink-muted hover:text-ink"
                    >
                      Cancel
                    </button>
                  </div>
                </form>

                <ChangePasswordForm embedded />
              </div>
            )}

            {!isEditing && (
              <div className="flex flex-wrap gap-3 border-t border-border pt-6">
                <Link
                  to="/saved"
                  className="rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-500/25 hover:bg-accent-hover"
                >
                  View saved lists
                </Link>
                <Link
                  to="/questionnaire"
                  className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-ink-muted hover:border-accent hover:text-accent"
                >
                  New match search
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-xl border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
