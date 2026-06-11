import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCars, useCarFilters } from '../hooks/useCars';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import AppHeader from '../components/layout/AppHeader';
import CarCatalogCard from '../components/cars/CarCatalogCard';
import CarFilters from '../components/cars/CarFilters';
import { CardSkeleton } from '../components/ui/LoadingSkeleton';

const EMPTY = { search: '', bodyType: '', fuelType: '', make: '' };

export default function BrowseCars() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    bodyType: searchParams.get('bodyType') || '',
    fuelType: searchParams.get('fuelType') || '',
    make: searchParams.get('make') || '',
  });
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebouncedValue(filters.search, 350);

  const queryParams = useMemo(
    () => ({
      page,
      limit: 12,
      sort: 'price-asc',
      ...(debouncedSearch && { search: debouncedSearch }),
      ...(filters.bodyType && { bodyType: filters.bodyType }),
      ...(filters.fuelType && { fuelType: filters.fuelType }),
      ...(filters.make && { make: filters.make }),
    }),
    [page, debouncedSearch, filters.bodyType, filters.fuelType, filters.make]
  );

  const { data: filterOptions } = useCarFilters();
  const { data, isLoading, isFetching, isError, error, refetch } = useCars(queryParams);

  const handleFilterChange = (next) => {
    setFilters(next);
    setPage(1);
    const params = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => v && params.set(k, v));
    setSearchParams(params, { replace: true });
  };

  const handleClear = () => {
    setFilters(EMPTY);
    setPage(1);
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="min-h-screen bg-surface">
      <AppHeader />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="mb-6 sm:mb-8">
          <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            All cars
          </h1>
          <p className="mt-1 text-sm text-ink-muted sm:text-base">
            Search and filter by type, fuel, or brand — {data?.total ?? '…'} in our
            database.
          </p>
        </div>

        <CarFilters
          filters={filterOptions}
          values={filters}
          onChange={handleFilterChange}
          onClear={handleClear}
        />

        {isLoading ? (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : isError ? (
          <div className="mt-16 text-center">
            <p className="text-lg font-semibold text-ink">Could not load cars</p>
            <p className="mt-2 text-ink-muted">
              {error?.response?.data?.error || 'Check your connection and try again.'}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white"
            >
              Retry
            </button>
          </div>
        ) : data?.cars?.length === 0 ? (
          <div className="mt-16 text-center">
            <p className="text-lg font-semibold text-ink">No cars found</p>
            <p className="mt-2 text-ink-muted">Try clearing filters or a different search.</p>
            <button
              type="button"
              onClick={handleClear}
              className="mt-4 text-sm font-semibold text-accent hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 flex items-center justify-between text-sm text-ink-muted">
              <span>
                Showing {(page - 1) * data.limit + 1}–
                {Math.min(page * data.limit, data.total)} of {data.total}
              </span>
              {isFetching && <span className="text-accent">Updating…</span>}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {data.cars.map((car) => (
                <CarCatalogCard key={car._id} car={car} />
              ))}
            </div>

            {data.pages > 1 && (
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="rounded-xl border border-border px-4 py-2 text-sm font-medium disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="px-3 text-sm text-ink-muted">
                  Page {page} of {data.pages}
                </span>
                <button
                  type="button"
                  disabled={page >= data.pages}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded-xl bg-accent px-4 py-2 text-sm font-bold text-white disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
