import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';

const COLS = [
  ['id', 'Order', 'text-left'],
  ['customer', 'Customer', 'text-left'],
  ['date', 'Date', 'text-left'],
  ['amount', 'Amount', 'text-right'],
];

function SortIcon({ active, direction }) {
  if (!active) return <ArrowUpDown size={13} />;
  return direction === 'asc' ? <ArrowUp size={13} /> : <ArrowDown size={13} />;
}

export function RecentOrdersTableHead({ sort, onSort }) {
  return (
    <thead>
      <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400">
        {COLS.map(([key, label, align]) => (
          <th
            key={key}
            className={`py-2.5 px-3 first:pl-4 ${align}`}
            aria-sort={
              sort.key === key ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'
            }
          >
            <button
              type="button"
              onClick={() => onSort(key)}
              className={`inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider hover:text-indigo-600 ${align === 'text-right' ? 'flex-row-reverse' : ''}`}
            >
              {label}
              <SortIcon active={sort.key === key} direction={sort.direction} />
            </button>
          </th>
        ))}
        <th className="py-2.5 px-3 text-center">Payment</th>
        <th className="py-2.5 pl-3 pr-4 text-center">Status</th>
      </tr>
    </thead>
  );
}
