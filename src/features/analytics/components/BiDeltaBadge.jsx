import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export function BiDeltaBadge({ value, unit = '%', positiveIsGood = true }) {
  const isUp = value >= 0;
  const isPositive = positiveIsGood ? isUp : !isUp;
  const Icon = isUp ? ArrowUpRight : ArrowDownRight;
  const tone = isPositive
    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
    : 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300';

  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${tone}`}
    >
      <Icon size={12} aria-hidden="true" />
      {Math.abs(value).toFixed(1)}
      {unit}
    </span>
  );
}
