import { CARD_BASE } from '../../shared/constants/layouts';
import { Sk } from './SkPrimitives';

const CELL_WIDTHS = ['w-3/4', 'w-5/6', 'w-2/3', 'w-4/5', 'w-1/2'];
const DEFAULT_COLUMNS = ['Item', 'Customer', 'Status', 'Amount', 'Updated'];

export function TableSkeleton({
  columns = DEFAULT_COLUMNS,
  rows = 6,
  withAvatar = false,
  showToolbar = false,
  className = '',
}) {
  const headers = Array.isArray(columns)
    ? columns
    : Array.from({ length: columns }, (_, i) => `Column ${i + 1}`);
  const gridStyle = { gridTemplateColumns: `repeat(${headers.length}, minmax(0, 1fr))` };

  return (
    <div className={`${CARD_BASE} p-5 ${className}`.trim()} aria-hidden="true">
      {showToolbar && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Sk className="h-9 w-56 rounded-lg" />
          <div className="flex items-center gap-2">
            <Sk className="h-9 w-28 rounded-lg" />
            <Sk className="h-9 w-24 rounded-lg" />
          </div>
        </div>
      )}
      <div className="space-y-3">
        <div
          className="grid gap-3 border-b border-slate-200 pb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:border-zinc-800 dark:text-zinc-500"
          style={gridStyle}
        >
          {headers.map((label) => (
            <span key={label} className="truncate">
              {label}
            </span>
          ))}
        </div>
        {Array.from({ length: rows }, (_, rowIndex) => (
          <div key={rowIndex} className="grid items-center gap-3 py-1.5" style={gridStyle}>
            {headers.map((label, colIndex) => {
              const width = CELL_WIDTHS[(rowIndex * 3 + colIndex) % CELL_WIDTHS.length];
              return withAvatar && colIndex === 0 ? (
                <div key={label} className="flex items-center gap-2.5">
                  <Sk className="h-8 w-8 shrink-0 rounded-full" />
                  <Sk className={`h-4 ${width}`} />
                </div>
              ) : (
                <Sk key={label} className={`h-4 ${width}`} />
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-zinc-800">
        <Sk className="h-3.5 w-36" />
        <div className="flex items-center gap-2">
          <Sk className="h-8 w-20 rounded-lg" />
          <Sk className="h-8 w-16 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
