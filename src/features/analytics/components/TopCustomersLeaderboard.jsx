import { ArrowUpRight, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../../../components/ui/EmptyState';
import { TopCustomerRow } from './TopCustomerRow';

export function TopCustomersLeaderboard({ customers }) {
  return (
    <section
      className="rounded-xl border border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 shadow-2xs"
      aria-labelledby="top-customers-title"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"
            aria-hidden="true"
          >
            <Trophy size={16} />
          </span>
          <div>
            <h2
              id="top-customers-title"
              className="text-base font-semibold text-slate-900 dark:text-zinc-100"
            >
              Top revenue customers
            </h2>
            <p className="text-sm text-slate-500 dark:text-zinc-400">
              Highest-spending accounts in the selected period
            </p>
          </div>
        </div>
        <Link
          to="/customers"
          className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
        >
          View directory <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
      {customers.length ? (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-200/80 dark:border-zinc-800 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                <th scope="col" className="pb-2.5 pr-3">
                  Customer
                </th>
                <th scope="col" className="pb-2.5 px-3 text-right">
                  Orders
                </th>
                <th scope="col" className="pb-2.5 px-3 text-right">
                  AOV
                </th>
                <th scope="col" className="pb-2.5 px-3">
                  Last order
                </th>
                <th scope="col" className="pb-2.5 pl-3 text-right">
                  Revenue
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/80">
              {customers.map((c, index) => (
                <TopCustomerRow key={c.key} customer={c} index={index} />
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          className="mt-4 h-48"
          variant="first-use"
          title="No customer revenue"
          description="No customer revenue recorded in this date range."
        />
      )}
    </section>
  );
}
