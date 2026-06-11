import { Link } from 'react-router-dom';
import { useSavedShortlists } from '../hooks/useSaveShortlist';
import AppHeader from '../components/layout/AppHeader';
import EmptyState from '../components/ui/EmptyState';
import { PageSkeleton } from '../components/ui/LoadingSkeleton';

export default function SavedLists() {
  const { data: lists, isLoading, error } = useSavedShortlists();
  return (
    <div className="min-h-screen bg-surface">
      <AppHeader />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink">Your saved shortlists</h1>
          <p className="mt-1 text-ink-muted">Pick up where you left off or share a link.</p>
        </div>

        {isLoading && <PageSkeleton />}

        {error && (
          <p className="mt-8 text-center text-red-600">Could not load saved lists.</p>
        )}

        {!isLoading && !error && lists?.length === 0 && (
          <EmptyState
            title="No saved lists yet"
            description="Complete the match finder and save your shortlist to see it here."
            actionLabel="Find my match"
            actionTo="/questionnaire"
          />
        )}

        {lists?.length > 0 && (
          <ul className="mt-8 space-y-3">
            {lists.map((list) => (
              <li
                key={list.id}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-surface-elevated p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
              >
                <div>
                  <p className="font-medium text-ink">
                    {list.carCount} cars · {list.answerCount} answers
                  </p>
                  <p className="text-sm text-ink-muted">
                    Saved {new Date(list.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    to={`/share/${list.shareToken}`}
                    className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover"
                  >
                    View
                  </Link>
                  <button
                    type="button"
                    onClick={() => navigator.clipboard.writeText(list.shareUrl)}
                    className="rounded-full border border-border px-4 py-2 text-sm font-medium text-ink-muted hover:text-ink"
                  >
                    Copy link
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
