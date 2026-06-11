export default function OptionButton({
  label,
  selected,
  onClick,
  compact = false,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'w-full rounded-xl border-2 text-left transition-all duration-200',
        compact ? 'px-4 py-3 text-sm' : 'px-5 py-4 text-base',
        selected
          ? 'border-accent bg-accent-soft shadow-md shadow-blue-500/15 ring-1 ring-accent/30'
          : 'border-border bg-surface-elevated hover:border-accent/50 hover:bg-accent-soft/40',
      ].join(' ')}
    >
      <span className="font-semibold text-ink">{label}</span>
    </button>
  );
}
