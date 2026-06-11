import { useState } from 'react';

function FilterChip({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold capitalize transition sm:px-4 sm:text-sm ${
        active
          ? 'bg-accent text-white shadow-md shadow-blue-500/20'
          : 'border border-border bg-surface-elevated text-ink-muted hover:border-accent/40'
      }`}
    >
      {label}
    </button>
  );
}

export default function CarFilters({ filters, values, onChange, onClear }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const hasActive = values.search || values.bodyType || values.fuelType || values.make;

  const setCategory = (key, val) => {
    const next = values[key] === val ? '' : val;
    onChange({ ...values, [key]: next, search: '' });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <input
            type="search"
            placeholder="Search make, model…"
            value={values.search}
            onChange={(e) => onChange({ ...values, search: e.target.value })}
            className="w-full rounded-xl border border-border bg-surface-elevated py-2.5 pl-10 pr-4 text-sm outline-none focus:border-accent sm:py-3"
          />
          <svg
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-sm font-semibold sm:hidden"
        >
          Filters {hasActive && <span className="h-2 w-2 rounded-full bg-accent" />}
        </button>
        {hasActive && (
          <button
            type="button"
            onClick={onClear}
            className="text-sm font-medium text-accent hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      <div className={`space-y-4 ${mobileOpen ? 'block' : 'hidden sm:block'}`}>
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-ink-muted">
            Body type
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
            {filters?.bodyTypes?.map((t) => (
              <FilterChip
                key={t}
                label={t}
                active={values.bodyType === t}
                onClick={() => setCategory('bodyType', t)}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-ink-muted">
            Fuel type
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {filters?.fuelTypes?.map((t) => (
              <FilterChip
                key={t}
                label={t}
                active={values.fuelType === t}
                onClick={() => setCategory('fuelType', t)}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-ink-muted">
            Brand
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {filters?.makes?.map((m) => (
              <FilterChip
                key={m}
                label={m}
                active={values.make === m}
                onClick={() => setCategory('make', m)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
