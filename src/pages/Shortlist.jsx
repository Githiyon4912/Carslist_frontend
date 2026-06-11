import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShortlist } from '../hooks/useShortlist';
import { useSaveShortlist } from '../hooks/useSaveShortlist';
import { useAuthStore } from '../store/authStore';
import { useQuestionnaireStore } from '../store/questionnaireStore';
import ShortlistCard from '../components/cars/ShortlistCard';
import AppHeader from '../components/layout/AppHeader';
import EmptyState from '../components/ui/EmptyState';

export default function Shortlist() {
  const navigate = useNavigate();
  const { results, answers } = useShortlist();
  const saveMutation = useSaveShortlist();
  const isAuthenticated = Boolean(useAuthStore((s) => s.token));
  const [shareUrl, setShareUrl] = useState('');
  const [status, setStatus] = useState('');
  const resetQuestionnaire = useQuestionnaireStore((s) => s.reset);

  const handleSave = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/shortlist' } });
      return;
    }

    setStatus('');
    try {
      const data = await saveMutation.mutateAsync({
        carIds: results.map((r) => r.car._id),
        answers,
      });
      setShareUrl(data.shareUrl);
      setStatus('saved');
      resetQuestionnaire();
    } catch {
      setStatus('error');
    }
  };

  const copyShareLink = async () => {
    if (shareUrl) {
      await navigator.clipboard.writeText(shareUrl);
      setStatus('copied');
      setTimeout(() => setStatus('saved'), 2000);
    }
  };

  if (results.length === 0) {
    return (
      <div className="min-h-screen bg-surface">
        <AppHeader />
        <EmptyState
          title="No shortlist yet"
          description="Answer a few questions and we'll find 3–4 cars that fit your priorities."
          actionLabel="Find my match"
          actionTo="/questionnaire"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <AppHeader />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-accent">
              Your shortlist
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
              {results.length} cars matched your priorities
            </h1>
            <p className="mt-2 max-w-xl text-ink-muted">
              Each pick is scored against what you told us — with a plain-English
              reason why it fits.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              to="/questionnaire?edit=1"
              className="rounded-full border border-border px-4 py-2 text-sm font-medium text-ink-muted hover:text-ink"
            >
              Edit answers
            </Link>
            <button
              type="button"
              onClick={handleSave}
              disabled={saveMutation.isPending}
              className="rounded-xl bg-accent px-4 py-2 text-sm font-bold text-white shadow-md shadow-blue-500/25 hover:bg-accent-hover disabled:opacity-50"
            >
              {saveMutation.isPending ? 'Saving…' : 'Save shortlist'}
            </button>
          </div>
        </div>

        {status === 'saved' && shareUrl && (
          <div className="mt-4 flex flex-col gap-2 rounded-xl border border-success/20 bg-success/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink">Shortlist saved. Share this link:</p>
            <button
              type="button"
              onClick={copyShareLink}
              className="truncate text-left text-sm font-medium text-accent hover:underline sm:max-w-md"
            >
              {status === 'copied' ? 'Copied!' : shareUrl}
            </button>
          </div>
        )}

        {status === 'error' && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            Could not save. Please try again.
          </p>
        )}

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {results.map((result) => (
            <ShortlistCard
              key={result.car._id}
              result={result}
              onSave={handleSave}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
