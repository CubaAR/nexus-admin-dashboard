import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';

const COLUMNS = [
  { key: 'id', label: 'Order ID', sortable: true, align: 'text-left' },
  { key: 'customer', label: 'Customer', sortable: false, align: 'text-left' },
  { key: 'date', label: 'Order date', sortable: true, align: 'text-left' },
  { key: 'items', label: 'Items', sortable: false, align: 'text-right' },
  { key: 'amount', label: 'Total', sortable: true, align: 'text-right' },
  { key: 'paymentMethod', label: 'Method', sortable: false, align: 'text-left' },
  { key: 'paymentStatus', label: 'Payment', sortable: false, align: 'text-center' },
  { key: 'orderStatus', label: 'Status', sortable: false, align: 'text-center' },
];

function SortIcon({ active, direction }) {
  if (!active) return <ArrowUpDown size={13} />;
  return direction === 'asc' ? <ArrowUp size={13} /> : <ArrowDown size={13} />;
}

export function OrdersTableHeader({ allSelected, hasRows, onToggleSelectAll, onSort, sort }) {
  return (
    <thead>
      <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400">
        <th className="w-10 py-2.5 pl-4 pr-2">
          <input
            type="checkbox"
            checked={allSelected}
            disabled={!hasRows}
            onChange={onToggleSelectAll}
            aria-label="Select all orders on page"
            className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-indigo-600"
          />
        </th>
        {COLUMNS.map(({ key, label, sortable, align }) => (
          <th
            key={key}
            className={`py-2.5 px-3 whitespace-nowrap ${align}`}
            aria-sort={
              sortable && sort.key === key
                ? sort.direction === 'asc'
                  ? 'ascending'
                  : 'descending'
                : undefined
            }
          >
            {sortable ? (
              <button
                type="button"
                onClick={() => onSort(key)}
                className={`inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider hover:text-indigo-600 dark:hover:text-indigo-400 ${align === 'text-right' ? 'flex-row-reverse' : ''}`}
              >
                {label}
                <SortIcon active={sort.key === key} direction={sort.direction} />
              </button>
            ) : (
              label
            )}
          </th>
        ))}
        <th className="w-14 py-2.5 pl-2 pr-4 text-right">
          <span className="sr-only">Actions</span>
        </th>
      </tr>
    </thead>
  );
}
