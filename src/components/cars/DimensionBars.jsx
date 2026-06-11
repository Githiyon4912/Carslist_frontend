const LABELS = {
  budget: 'Budget fit',
  useCase: 'Use case',
  fuel: 'Fuel match',
  safety: 'Safety',
  runningCost: 'Running cost',
  space: 'Space',
};

export default function DimensionBars({ dimensionScores }) {
  if (!dimensionScores) return null;

  const entries = Object.entries(dimensionScores).sort(([, a], [, b]) => b - a);

  return (
    <div className="space-y-3">
      {entries.map(([dim, score]) => (
        <div key={dim}>
          <div className="mb-1 flex justify-between text-sm">
            <span className="text-ink-muted">{LABELS[dim] || dim}</span>
            <span className="font-medium text-ink">{score}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-accent transition-all"
              style={{ width: `${score}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
