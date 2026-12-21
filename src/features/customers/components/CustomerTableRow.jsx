import { Eye, UserCheck } from 'lucide-react';
import { currency, formatDate } from '../../../shared/utils/formatters';
import { getCustomerInitials } from '../utils/customerDisplay';

export function CustomerTableRow({
  customer,
  orderCount,
  spend,
  saving,
  onSelect,
  onToggleStatus,
}) {
  const active = customer.status === 'Active';

  return (
    <tr className="border-b border-slate-100 last:border-b-0 transition-colors hover:bg-slate-50/70 dark:border-zinc-800/80 dark:hover:bg-zinc-800/40">
      <td className="py-2.5 pl-4 pr-3 align-middle">
        <div className="flex min-w-0 max-w-[260px] items-center gap-3">
          <span className="customer-avatar">{getCustomerInitials(customer.name)}</span>
          <div className="min-w-0">
            <div className="truncate text-sm font-medium text-slate-900 dark:text-zinc-100">
              {customer.name}
            </div>
            <div className="truncate text-xs text-slate-500 dark:text-zinc-400">
              {customer.email}
            </div>
          </div>
        </div>
      </td>
      <td className="py-2.5 px-3 align-middle text-sm whitespace-nowrap text-slate-500 dark:text-zinc-400">
        {customer.id}
      </td>
      <td className="py-2.5 px-3 align-middle text-sm whitespace-nowrap text-slate-600 dark:text-zinc-300">
        {formatDate(new Date(`${customer.registeredAt}T00:00:00`), {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })}
      </td>
      <td className="py-2.5 px-3 align-middle text-right text-sm tabular-nums whitespace-nowrap text-slate-700 dark:text-zinc-300">
        {orderCount}
      </td>
      <td className="py-2.5 px-3 align-middle text-right text-sm font-semibold tabular-nums whitespace-nowrap text-slate-900 dark:text-zinc-100">
        {currency.format(spend)}
      </td>
      <td className="py-2.5 px-3 align-middle text-center whitespace-nowrap">
        <span className={`management-badge ${active ? 'badge-active' : 'badge-inactive'}`}>
          {customer.status}
        </span>
      </td>
      <td className="py-2.5 pl-3 pr-4 align-middle whitespace-nowrap">
        <div className="flex items-center justify-end gap-1">
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600 dark:text-zinc-400 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300"
            aria-label={`View ${customer.name}`}
            onClick={() => onSelect(customer)}
          >
            <Eye size={15} />
          </button>
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600 disabled:opacity-50 dark:text-zinc-400 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300"
            aria-label={`Change ${customer.name} status`}
            title="Toggle status"
            disabled={saving}
            onClick={() => onToggleStatus(customer)}
          >
            <UserCheck size={15} />
          </button>
        </div>
      </td>
    </tr>
  );
}
