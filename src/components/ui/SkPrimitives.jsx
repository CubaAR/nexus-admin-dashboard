import { CARD_BASE } from '../../shared/constants/layouts';

const SHIMMER =
  'relative overflow-hidden rounded-md bg-slate-200/80 dark:bg-zinc-800/80 before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/60 dark:before:via-white/10 before:to-transparent before:animate-shimmer motion-reduce:before:hidden';

export function Sk({ className = '', ...props }) {
  return <div aria-hidden="true" className={`${SHIMMER} ${className}`.trim()} {...props} />;
}

export function KpiSkeleton({ className = '' }) {
  return (
    <div className={`${CARD_BASE} p-5 ${className}`.trim()} aria-hidden="true">
      <div className="flex items-center justify-between gap-3">
        <Sk className="h-3.5 w-24" />
        <Sk className="h-8 w-8 rounded-lg" />
      </div>
      <div className="mt-4 flex items-end justify-between gap-3">
        <Sk className="h-7 w-28" />
        <Sk className="h-8 w-16" />
      </div>
      <div className="mt-3.5 flex items-center gap-2">
        <Sk className="h-4 w-14 rounded-full" />
        <Sk className="h-3 w-24" />
      </div>
    </div>
  );
}
