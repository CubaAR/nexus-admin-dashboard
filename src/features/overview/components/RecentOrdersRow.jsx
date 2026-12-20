import { StatusBadge } from '../../../components/data-display/StatusBadge';
import { exactCurrency, formatDate } from '../../../shared/utils/formatters';

export function RecentOrdersRow({ order }) {
  return (
    <tr className="border-b border-slate-100 last:border-b-0 transition-colors hover:bg-slate-50/70 dark:border-zinc-800/80 dark:hover:bg-zinc-800/40">
      <td className="py-2.5 pl-4 pr-3 text-sm font-semibold whitespace-nowrap text-indigo-600 dark:text-indigo-400">
        {order.id}
      </td>
      <td className="py-2.5 px-3">
        <div className="min-w-0 max-w-[200px]">
          <div className="truncate text-sm font-medium text-slate-900 dark:text-zinc-100">
            {order.customer}
          </div>
          <div className="truncate text-xs text-slate-500 dark:text-zinc-400">{order.email}</div>
        </div>
      </td>
      <td className="py-2.5 px-3 text-sm whitespace-nowrap text-slate-500 dark:text-zinc-400">
        {formatDate(order.date, { month: 'short', day: 'numeric' })}
      </td>
      <td className="py-2.5 px-3 text-right text-sm font-semibold tabular-nums whitespace-nowrap text-slate-900 dark:text-zinc-100">
        {exactCurrency.format(order.amount)}
      </td>
      <td className="py-2.5 px-3 text-center whitespace-nowrap">
        <StatusBadge status={order.paymentStatus} />
      </td>
      <td className="py-2.5 pl-3 pr-4 text-center whitespace-nowrap">
        <StatusBadge status={order.orderStatus} />
      </td>
    </tr>
  );
}
