export default function MatchScore({ score, size = 'md' }) {
  const sizes = {
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  const tier =
    score >= 85
      ? 'bg-emerald-500 text-white shadow-emerald-500/30'
      : 'bg-white/95 text-accent shadow-lg';

  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full font-bold shadow ${sizes[size]} ${tier}`}
    >
      {score}% match
    </span>
  );
}
