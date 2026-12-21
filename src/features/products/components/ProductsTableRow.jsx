import { Pencil, Trash2 } from 'lucide-react';
import { LOW_STOCK_THRESHOLD } from '../../../shared/constants/management';
import { currency } from '../../../shared/utils/formatters';
import { ProductVisual } from './ProductVisual';

export function ProductsTableRow({ product, onEdit, onDelete }) {
  const badgeClass =
    product.status === 'Active'
      ? 'badge-active'
      : product.status === 'Draft'
        ? 'badge-neutral'
        : 'badge-inactive';

  return (
    <tr className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50/70 dark:border-zinc-800/80 dark:hover:bg-zinc-800/40">
      <td className="py-2.5 pl-4 pr-3">
        <div className="flex min-w-0 max-w-[260px] items-center gap-2.5">
          <ProductVisual product={product} />
          <div className="min-w-0">
            <strong className="block truncate text-sm font-medium text-slate-900 dark:text-zinc-100">
              {product.name}
            </strong>
            <small className="block truncate text-xs text-slate-500 dark:text-zinc-400">
              {product.id}
            </small>
          </div>
        </div>
      </td>
      <td className="py-2.5 px-3 text-sm text-slate-500 whitespace-nowrap dark:text-zinc-400">
        {product.sku}
      </td>
      <td className="py-2.5 px-3 text-sm text-slate-600 whitespace-nowrap dark:text-zinc-300">
        {product.category}
      </td>
      <td className="py-2.5 px-3 text-right text-sm tabular-nums whitespace-nowrap text-slate-800 dark:text-zinc-200">
        {currency.format(product.price)}
      </td>
      <td className="py-2.5 px-3 text-right text-sm tabular-nums whitespace-nowrap">
        <span
          className={
            product.stock === 0
              ? 'stock-empty'
              : product.stock <= LOW_STOCK_THRESHOLD
                ? 'stock-low'
                : ''
          }
        >
          {product.stock}
        </span>
        <small className="block text-xs text-slate-500 dark:text-zinc-400">
          {product.stock === 0
            ? 'Out of stock'
            : product.stock <= LOW_STOCK_THRESHOLD
              ? 'Low stock'
              : 'In stock'}
        </small>
      </td>
      <td className="py-2.5 px-3 text-right text-sm font-semibold tabular-nums whitespace-nowrap text-slate-900 dark:text-zinc-100">
        {currency.format(product.price * product.stock)}
      </td>
      <td className="py-2.5 px-3 text-center whitespace-nowrap">
        <span className={`management-badge ${badgeClass}`}>{product.status}</span>
      </td>
      <td className="py-2.5 pl-3 pr-4 text-right whitespace-nowrap">
        <div className="flex items-center justify-end gap-1">
          <button
            type="button"
            className="order-view-button"
            aria-label={`Edit ${product.name}`}
            onClick={() => onEdit(product)}
          >
            <Pencil size={15} />
          </button>
          <button
            type="button"
            className="order-view-button danger-action"
            aria-label={`Delete ${product.name}`}
            onClick={() => onDelete(product)}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </td>
    </tr>
  );
}
