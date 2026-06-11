import { motion } from 'framer-motion';
import OptionButton from './OptionButton';
import { formatBudgetLabel } from '../../lib/format';

export default function StepCard({
  question,
  value,
  onChange,
  onToggleMulti,
  direction = 1,
}) {
  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
  };

  return (
    <motion.div
      key={question.id}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="card-shine rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8"
    >
      <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">{question.text}</h2>
      {question.optional && (
        <p className="mt-1 text-sm text-ink-muted">Optional — skip if no preference</p>
      )}

      <div className="mt-6">
        {question.type === 'range' && (
          <div className="space-y-4">
            <div className="text-center">
              <span className="font-display text-4xl font-bold text-accent">
                {formatBudgetLabel(value ?? question.default)}
              </span>
              <p className="mt-1 text-sm text-ink-muted">on-road budget</p>
            </div>
            <input
              type="range"
              min={question.min}
              max={question.max}
              step={question.step}
              value={value ?? question.default}
              onChange={(e) => onChange(Number(e.target.value))}
              className="w-full accent-accent"
            />
            <div className="flex justify-between text-xs text-ink-muted">
              <span>{formatBudgetLabel(question.min)}</span>
              <span>{formatBudgetLabel(question.max)}</span>
            </div>
          </div>
        )}

        {(question.type === 'single' ||
          question.type === 'scale' ||
          question.type === 'binary') && (
          <div className="grid gap-3 sm:grid-cols-2">
            {question.options.map((opt) => (
              <OptionButton
                key={opt.value}
                label={opt.label}
                selected={value === opt.value}
                onClick={() => onChange(opt.value)}
              />
            ))}
          </div>
        )}

        {question.type === 'multi' && (
          <div className="grid gap-3 sm:grid-cols-2">
            {question.options.map((opt) => (
              <OptionButton
                key={opt.value}
                label={opt.label}
                selected={(value || []).includes(opt.value)}
                onClick={() => onToggleMulti(opt.value)}
                compact
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
