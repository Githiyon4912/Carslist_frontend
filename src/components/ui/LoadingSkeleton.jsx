export function CardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-border bg-surface-elevated">
      <div className="h-48 bg-border" />
      <div className="space-y-3 p-5">
        <div className="h-5 w-2/3 rounded bg-border" />
        <div className="h-4 w-1/2 rounded bg-border" />
        <div className="h-8 w-full rounded bg-border" />
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-4xl animate-pulse space-y-6 px-6 py-10">
      <div className="h-8 w-48 rounded bg-border" />
      <div className="h-4 w-72 rounded bg-border" />
      <div className="grid gap-6 sm:grid-cols-2">
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </div>
  );
}
