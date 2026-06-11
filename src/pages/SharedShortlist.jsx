import { useParams, Link } from 'react-router-dom';
import { useSharedShortlist } from '../hooks/useSaveShortlist';
import ShortlistCard from '../components/cars/ShortlistCard';
import AppHeader from '../components/layout/AppHeader';
import EmptyState from '../components/ui/EmptyState';
import { PageSkeleton } from '../components/ui/LoadingSkeleton';

export default function SharedShortlist() {
  const { token } = useParams();
  const { data, isLoading, error } = useSharedShortlist(token);

  return (
    <div className="min-h-screen bg-surface">
      <AppHeader />

      {isLoading && <PageSkeleton />}

      {error && (
        <EmptyState
          title="Shortlist not found"
          description="This link may have expired or been removed."
          actionLabel="Find my match"
          actionTo="/questionnaire"
        />
      )}

      {data && (
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Shared with you
          </p>
          <h1 className="mt-2 font-display text-3xl text-ink">
            {data.results.length} car picks
          </h1>
          <p className="mt-2 text-ink-muted">
            Scored against the buyer&apos;s priorities — same engine, same rationale.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {data.results.map((result) => (
              <ShortlistCard key={result.car._id} result={result} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/questionnaire"
              className="inline-flex rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
            >
              Find my own match
            </Link>
          </div>
        </main>
      )}
    </div>
  );
}
