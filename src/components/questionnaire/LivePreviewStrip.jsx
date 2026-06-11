import { formatPrice } from '../../lib/format';
import CarImage from '../cars/CarImage';

function PreviewCard({ result, loading }) {
  const car = result?.car;

  if (loading && !car) {
    return (
      <div className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-surface-elevated p-3 animate-pulse">
        <div className="h-16 w-24 shrink-0 rounded-lg bg-border" />
        <div className="min-w-0 flex-1 space-y-2">
          <div className="h-3 w-24 rounded bg-border" />
          <div className="h-2 w-16 rounded bg-border" />
        </div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-accent/30 bg-accent-soft/30 p-3">
        <span className="text-xs font-medium text-accent">Answer to preview</span>
      </div>
    );
  }

  return (
    <div className="card-shine flex flex-1 items-center gap-3 overflow-hidden rounded-xl border border-border bg-surface-elevated p-2 transition-all">
      <CarImage
        src={car.imageUrl}
        alt={`${car.make} ${car.model}`}
        className="h-16 w-24 shrink-0 rounded-lg object-cover"
      />
      <div className="min-w-0 flex-1 pr-2">
        <p className="truncate text-sm font-bold text-ink">
          {car.make} {car.model}
        </p>
        <p className="text-xs text-ink-muted">
          {formatPrice(car.price)} ·{' '}
          <span className="font-semibold text-accent">{result.matchScore}%</span> match
        </p>
      </div>
    </div>
  );
}

export default function LivePreviewStrip({ results, isLoading, isFetching }) {
  const slots = [0, 1, 2].map((i) => results[i] ?? null);
  const showLoading = isLoading || (isFetching && results.length === 0);

  return (
    <div className="rounded-2xl border border-accent/20 bg-gradient-to-br from-accent-soft/40 to-surface-elevated p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-bold text-ink">Live preview</p>
        {isFetching && results.length > 0 && (
          <span className="flex items-center gap-1.5 text-xs font-medium text-accent">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Updating…
          </span>
        )}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        {slots.map((result, i) => (
          <PreviewCard key={i} result={result} loading={showLoading} />
        ))}
      </div>
    </div>
  );
}
