import { exactCurrency, formatDate, integerFormat } from '../../../shared/utils/formatters';

const RANK_BADGES = [
  'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  'bg-slate-200 text-slate-700 dark:bg-zinc-800 dark:text-zinc-200',
  'bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300',
];

export function TopCustomerRow({ customer, index }) {
  const rankClass =
    RANK_BADGES[index] ?? 'bg-slate-100 text-slate-500 dark:bg-zinc-800/70 dark:text-zinc-400';

  return (
    <tr className="hover:bg-slate-50/70 dark:hover:bg-zinc-800/40 transition-colors">
      <td className="py-2.5 pr-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums ${rankClass}`}
          >
            {index + 1}
          </span>
          <div className="min-w-0 max-w-[180px]">
            <div className="text-sm font-medium text-slate-900 dark:text-zinc-100 truncate">
              {customer.name}
            </div>
            <div className="text-xs text-slate-500 dark:text-zinc-400 truncate">
              {customer.email || customer.id}
            </div>
          </div>
        </div>
      </td>
      <td className="py-2.5 px-3 text-right text-sm font-medium text-slate-700 dark:text-zinc-300 tabular-nums">
        {integerFormat.format(customer.orderCount)}
      </td>
      <td className="py-2.5 px-3 text-right text-sm text-slate-600 dark:text-zinc-300 tabular-nums">
        {exactCurrency.format(customer.aov)}
      </td>
      <td className="py-2.5 px-3 text-sm text-slate-500 dark:text-zinc-400 whitespace-nowrap tabular-nums">
        {formatDate(customer.lastOrderDate, { month: 'short', day: 'numeric', year: 'numeric' })}
      </td>
      <td className="py-2.5 pl-3 text-right text-sm font-semibold text-slate-900 dark:text-zinc-100 tabular-nums">
        {exactCurrency.format(customer.totalSpend)}
      </td>
    </tr>
  );
}
