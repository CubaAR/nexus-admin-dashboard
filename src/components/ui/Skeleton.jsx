import { CARD_BASE } from '../../shared/constants/layouts';
import { Sk } from './SkPrimitives';

export { Sk } from './SkPrimitives';
export { TableSkeleton } from './TableSkeleton';

const BAR_HEIGHTS = [40, 65, 50, 80, 55, 70, 45];

export function KpiSkeleton({ className = '' }) {
  return (
    <div className={`${CARD_BASE} ${className}`.trim()} aria-hidden="true">
      <div className="flex items-center justify-between gap-3">
        <Sk className="h-3.5 w-24" />
        <Sk className="h-8 w-8 rounded-lg" />
      </div>
      <Sk className="mt-3 h-7 w-28" />
      <Sk className="mt-2.5 h-3 w-20" />
    </div>
  );
}

export function ChartSkeleton({ className = '', heightClass = 'h-64' }) {
  return (
    <div className={`${CARD_BASE} p-5 ${className}`.trim()} aria-hidden="true">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <Sk className="h-4 w-40" />
          <Sk className="h-3 w-52" />
        </div>
        <Sk className="h-5 w-20 rounded-full" />
      </div>
      <div className={`relative mt-5 ${heightClass}`}>
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="border-b border-slate-100 dark:border-zinc-800/60" />
          ))}
        </div>
        <div className="relative flex h-full items-end gap-3 px-2 pt-4">
          {BAR_HEIGHTS.map((height, i) => (
            <Sk
              key={i}
              className="flex-1 rounded-t-md rounded-b-none"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
