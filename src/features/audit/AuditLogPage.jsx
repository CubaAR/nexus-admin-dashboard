import { ShieldCheck } from 'lucide-react';
import { AuditLogSkeleton } from '../../components/ui/RouteSkeletons';
import { useDelayedFlag } from '../../shared/hooks/useDelayedFlag';
import { useAuthStore } from '../../store/useAuthStore';
import { AuditFilters } from './components/AuditFilters';
import { AuditTable } from './components/AuditTable';
import { useAuditLog } from './hooks/useAuditLog';

export function AuditLogPage() {
  const role = useAuthStore((s) => s.role);
  const {
    filteredEntries,
    totalCount,
    filteredCount,
    search,
    setSearch,
    actionFilter,
    setActionFilter,
    entityFilter,
    setEntityFilter,
    hasActiveFilters,
    resetFilters,
    loading = false,
  } = useAuditLog();
  const showSkeleton = useDelayedFlag(Boolean(loading) && !totalCount);

  return (
    <section className="space-y-5" aria-labelledby="audit-log-heading">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1
            id="audit-log-heading"
            className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            Immutable Audit Log
          </h1>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Chronological record of workspace creates, updates, and deletions.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
          <ShieldCheck
            size={15}
            className="text-indigo-600 dark:text-indigo-400"
            aria-hidden="true"
          />
          <span>Active role:</span>
          <strong className="font-semibold text-slate-900 dark:text-white">{role}</strong>
        </div>
      </header>

      {showSkeleton ? (
        <AuditLogSkeleton />
      ) : loading && !totalCount ? null : (
        <>
          <AuditFilters
            search={search}
            onSearchChange={setSearch}
            actionFilter={actionFilter}
            onActionFilterChange={setActionFilter}
            entityFilter={entityFilter}
            onEntityFilterChange={setEntityFilter}
            filteredCount={filteredCount}
            totalCount={totalCount}
            hasActiveFilters={hasActiveFilters}
            onReset={resetFilters}
          />

          <AuditTable
            entries={filteredEntries}
            hasActiveFilters={hasActiveFilters}
            onReset={resetFilters}
          />
        </>
      )}
    </section>
  );
}
