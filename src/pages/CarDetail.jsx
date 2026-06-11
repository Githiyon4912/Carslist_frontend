import { Link, useParams } from 'react-router-dom';
import { useCar } from '../hooks/useCar';
import { useShortlist } from '../hooks/useShortlist';
import SpecGrid from '../components/cars/SpecGrid';
import MatchScore from '../components/cars/MatchScore';
import RationaleChip from '../components/cars/RationaleChip';
import DimensionBars from '../components/cars/DimensionBars';
import CarImage from '../components/cars/CarImage';
import AppHeader from '../components/layout/AppHeader';

function DetailSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-64 rounded-2xl bg-border sm:h-80" />
      <div className="h-8 w-64 rounded bg-border" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-20 rounded-xl bg-border" />
        ))}
      </div>
    </div>
  );
}

export default function CarDetail() {
  const { id } = useParams();
  const { data: car, isLoading, error } = useCar(id);
  const { getMatchForCar, results } = useShortlist();
  const match = getMatchForCar(id);

  return (
    <div className="min-h-screen bg-surface">
      <AppHeader />

      <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
        <Link
          to={results.length > 0 ? '/shortlist' : '/'}
          className="mb-6 inline-flex text-sm font-medium text-accent hover:underline"
        >
          ← Back to shortlist
        </Link>
        {isLoading && <DetailSkeleton />}

        {error && (
          <p className="text-center text-red-600">
            Could not load this car. It may have been removed.
          </p>
        )}

        {car && (
          <>
            <div className="card-shine overflow-hidden rounded-2xl border border-border bg-surface-elevated">
              <CarImage
                src={car.imageUrl}
                alt={`${car.make} ${car.model}`}
                className="h-64 w-full object-cover sm:h-96"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl text-ink sm:text-4xl">
                  {car.make} {car.model}
                </h1>
                <p className="mt-1 text-lg text-ink-muted">{car.variant}</p>
              </div>
              {match && <MatchScore score={match.matchScore} size="lg" />}
            </div>

            {match && (
              <div className="mt-6 rounded-2xl border border-border bg-surface-elevated p-6">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-muted">
                  Why this car fits you
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {match.rationale.map((line) => (
                    <RationaleChip key={line}>{line}</RationaleChip>
                  ))}
                </div>
                <div className="mt-6">
                  <h3 className="mb-4 text-sm font-semibold text-ink">
                    Match breakdown
                  </h3>
                  <DimensionBars dimensionScores={match.dimensionScores} />
                </div>
              </div>
            )}

            <section className="mt-10">
              <h2 className="font-display text-2xl text-ink">Specifications</h2>
              <div className="mt-4">
                <SpecGrid car={car} />
              </div>
            </section>

            {car.reviewSummary && (
              <section className="mt-10 rounded-2xl border border-border bg-surface-elevated p-6">
                <h2 className="font-display text-2xl text-ink">Reviews</h2>
                <p className="mt-3 leading-relaxed text-ink-muted">
                  {car.reviewSummary}
                </p>
                {car.avgRating > 0 && (
                  <p className="mt-3 text-sm font-medium text-ink">
                    Average rating: {car.avgRating}/5
                  </p>
                )}
              </section>
            )}

            {car.useCases?.length > 0 && (
              <section className="mt-8">
                <h3 className="text-sm font-semibold text-ink-muted">Best for</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {car.useCases.map((uc) => (
                    <RationaleChip key={uc}>
                      {uc.charAt(0).toUpperCase() + uc.slice(1)}
                    </RationaleChip>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}
