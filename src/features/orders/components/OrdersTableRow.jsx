import { Eye } from 'lucide-react';
import { exactCurrency, formatDate } from '../../../shared/utils/formatters';
import { OrderStatusDot } from './OrderStatusDot';

export function OrdersTableRow({ order, checked, onToggleSelect, onOpen }) {
  const itemCount = order.items.reduce((count, item) => count + item.quantity, 0);

  return (
    <tr
      onClick={() => onOpen(order.id)}
      className={`cursor-pointer border-b border-slate-100 last:border-b-0 transition-colors hover:bg-slate-50/70 dark:border-zinc-800/80 dark:hover:bg-zinc-800/40 ${checked ? 'bg-indigo-50/60 dark:bg-indigo-950/25' : ''}`}
    >
      <td className="py-2.5 pl-4 pr-2 align-middle" onClick={(e) => e.stopPropagation()}>
        <input
          type="checkbox"
          checked={checked}
          onChange={() => onToggleSelect?.(order.id)}
          aria-label={`Select order ${order.id}`}
          className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-indigo-600"
        />
      </td>
      <td className="py-2.5 px-3 align-middle text-sm font-semibold whitespace-nowrap text-indigo-600 dark:text-indigo-400">
        {order.id}
      </td>
      <td className="py-2.5 px-3 align-middle">
        <div className="min-w-0 max-w-[210px]">
          <div className="truncate text-sm font-medium text-slate-900 dark:text-zinc-100">
            {order.customer}
          </div>
          <div className="truncate text-xs text-slate-500 dark:text-zinc-400">{order.email}</div>
        </div>
      </td>
      <td className="py-2.5 px-3 align-middle text-sm whitespace-nowrap text-slate-500 dark:text-zinc-400">
        {formatDate(order.date, { month: 'short', day: 'numeric', year: 'numeric' })}
      </td>
      <td className="py-2.5 px-3 align-middle text-right text-sm tabular-nums whitespace-nowrap text-slate-700 dark:text-zinc-300">
        {itemCount}
      </td>
      <td className="py-2.5 px-3 align-middle text-right text-sm font-semibold tabular-nums whitespace-nowrap text-slate-900 dark:text-zinc-100">
        {exactCurrency.format(order.amount)}
      </td>
      <td className="py-2.5 px-3 align-middle text-sm whitespace-nowrap text-slate-600 dark:text-zinc-300">
        {order.paymentMethod}
      </td>
      <td className="py-2.5 px-3 align-middle text-center whitespace-nowrap">
        <OrderStatusDot status={order.paymentStatus} />
      </td>
      <td className="py-2.5 px-3 align-middle text-center whitespace-nowrap">
        <OrderStatusDot status={order.orderStatus} />
      </td>
      <td className="py-2.5 pl-2 pr-4 align-middle text-right" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600 dark:text-zinc-400 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300"
          aria-label={`View order ${order.id} details`}
          onClick={() => onOpen(order.id)}
        >
          <Eye size={16} />
        </button>
      </td>
    </tr>
  );
}
