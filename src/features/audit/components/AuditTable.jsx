import { FileClock } from 'lucide-react';
import { EmptyState } from '../../../components/ui/EmptyState';
import { AuditTableRow } from './AuditTableRow';

export function AuditTable({ entries, hasActiveFilters, onReset }) {
  if (!entries.length) {
    return (
      <EmptyState
        variant={hasActiveFilters ? 'filtered' : 'first-use'}
        activeFilters={hasActiveFilters}
        icon={FileClock}
        title="No audit events match your filters"
        description="Adjust the search query or filter criteria to inspect recorded changes."
        onClearFilters={hasActiveFilters ? onReset : undefined}
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="w-full divide-y divide-slate-200 text-left tabular-nums dark:divide-slate-800">
          <thead className="bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
            <tr>
              <th scope="col" className="px-4 py-2.5 whitespace-nowrap">
                Timestamp
              </th>
              <th scope="col" className="px-4 py-2.5 text-center whitespace-nowrap">
                Actor
              </th>
              <th scope="col" className="px-4 py-2.5 text-center whitespace-nowrap">
                Action
              </th>
              <th scope="col" className="px-4 py-2.5 whitespace-nowrap">
                Entity
              </th>
              <th scope="col" className="px-4 py-2.5">
                Changes
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {entries.map((entry) => (
              <AuditTableRow key={entry.id} entry={entry} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
