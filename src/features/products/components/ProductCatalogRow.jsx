import { Edit2, Package, Trash2 } from 'lucide-react';
import { StatusBadge } from '../../../components/data-display/StatusBadge';
import { Can } from '../../../components/ui/Can';
import { LOW_STOCK_THRESHOLD } from '../../../shared/constants/management';
import { currency, integerFormat } from '../../../shared/utils/formatters';

export function ProductCatalogRow({ product, checked, onToggleSelect, onEdit, onDelete }) {
  const stock = Number(product.stock ?? 0);
  const low = stock <= LOW_STOCK_THRESHOLD;

  return (
    <tr
      className={`border-b border-slate-100 last:border-b-0 transition-colors hover:bg-slate-50/70 dark:border-zinc-800/80 dark:hover:bg-zinc-800/40 ${
        checked ? 'bg-indigo-50/60 dark:bg-indigo-950/25' : ''
      }`}
    >
      <td className="py-2.5 pl-4 pr-2 align-middle">
        <input
          type="checkbox"
          checked={checked}
          onChange={() => onToggleSelect?.(product.id)}
          aria-label={`Select product ${product.name}`}
          className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-indigo-600"
        />
      </td>
      <td className="py-2.5 px-3 align-middle">
        <div className="flex min-w-0 max-w-[300px] items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-zinc-800 dark:text-zinc-400">
            <Package size={15} />
          </span>
          <div className="min-w-0">
            <div className="truncate text-sm font-medium text-slate-900 dark:text-zinc-100">
              {product.name}
            </div>
            <div className="truncate text-xs text-slate-500 dark:text-zinc-400">
              {product.sku || product.id}
            </div>
          </div>
        </div>
      </td>
      <td className="py-2.5 px-3 align-middle text-sm text-slate-600 whitespace-nowrap dark:text-zinc-300">
        {product.category}
      </td>
      <td className="py-2.5 px-3 align-middle text-right text-sm font-semibold tabular-nums whitespace-nowrap text-slate-900 dark:text-zinc-100">
        {currency.format(Number(product.price ?? 0))}
      </td>
      <td className="py-2.5 px-3 align-middle text-right text-sm tabular-nums whitespace-nowrap">
        <span
          className={
            low
              ? 'font-semibold text-amber-600 dark:text-amber-400'
              : 'text-slate-700 dark:text-zinc-200'
          }
        >
          {integerFormat.format(stock)}
        </span>
      </td>
      <td className="py-2.5 px-3 align-middle text-center whitespace-nowrap">
        <StatusBadge status={product.status} />
      </td>
      <td className="py-2.5 pl-3 pr-4 align-middle whitespace-nowrap">
        <div className="flex items-center justify-end gap-1">
          <Can perform="write">
            <button
              type="button"
              onClick={() => onEdit(product)}
              aria-label={`Edit ${product.name}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600 dark:text-zinc-400 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300"
            >
              <Edit2 size={15} />
            </button>
          </Can>
          <Can perform="delete">
            <button
              type="button"
              onClick={() => onDelete(product)}
              aria-label={`Delete ${product.name}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-rose-600 transition-colors hover:bg-rose-50 hover:text-rose-700 dark:text-rose-400 dark:hover:bg-rose-500/15"
            >
              <Trash2 size={15} />
            </button>
          </Can>
        </div>
      </td>
    </tr>
  );
}
