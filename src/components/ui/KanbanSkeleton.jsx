import { CARD_BASE } from '../../shared/constants/layouts';
import { Sk } from './Skeleton';

const KANBAN_COLUMNS = [
  { title: 'Backlog', count: 3 },
  { title: 'In Progress', count: 2 },
  { title: 'Review', count: 4 },
  { title: 'Done', count: 1 },
];

export function KanbanSkeleton() {
  return (
    <div
      className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 xl:grid-cols-4"
      aria-busy="true"
    >
      <span className="sr-only">Loading…</span>
      {KANBAN_COLUMNS.map(({ title, count }) => (
        <div
          key={title}
          className="space-y-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-900/60"
        >
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold text-slate-700 dark:text-zinc-200">{title}</span>
            <Sk className="h-5 w-7 rounded-full" />
          </div>
          {Array.from({ length: count }, (_, idx) => (
            <div key={idx} className={`${CARD_BASE} space-y-2.5 p-3.5`}>
              <Sk className="h-4 w-4/5" />
              <Sk className="h-3 w-full" />
              <div className="flex items-center justify-between pt-1">
                <Sk className="h-5 w-16 rounded-full" />
                <Sk className="h-6 w-6 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
