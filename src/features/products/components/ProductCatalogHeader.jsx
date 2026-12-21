import { ArrowUpDown } from 'lucide-react';

const HEADERS = [
  { key: 'name', label: 'Product', sortable: true, align: 'text-left' },
  { key: 'category', label: 'Category', sortable: true, align: 'text-left' },
  { key: 'price', label: 'Price', sortable: true, align: 'text-right' },
  { key: 'stock', label: 'Stock', sortable: true, align: 'text-right' },
  { key: 'status', label: 'Status', sortable: false, align: 'text-center' },
];

export function ProductCatalogHeader({ allSelected, hasRows, onToggleSelectAll, onSort }) {
  return (
    <thead>
      <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400">
        <th className="w-10 py-2.5 pl-4 pr-2">
          <input
            type="checkbox"
            checked={allSelected}
            disabled={!hasRows}
            onChange={onToggleSelectAll}
            aria-label="Select all products on page"
            className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-indigo-600"
          />
        </th>
        {HEADERS.map(({ key, label, sortable, align }) => (
          <th key={key} className={`py-2.5 px-3 whitespace-nowrap ${align}`}>
            {sortable ? (
              <button
                type="button"
                onClick={() => onSort(key)}
                className={`inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider hover:text-indigo-600 dark:hover:text-indigo-400 ${align === 'text-right' ? 'flex-row-reverse' : ''}`}
              >
                {label}
                <ArrowUpDown size={13} />
              </button>
            ) : (
              label
            )}
          </th>
        ))}
        <th className="w-24 py-2.5 pl-3 pr-4 text-right">
          <span className="sr-only">Actions</span>
        </th>
      </tr>
    </thead>
  );
}
