import { useCallback, useMemo, useState, useSyncExternalStore } from 'react';
import { getAuditLogSnapshot, subscribeAuditLog } from '../../../shared/api/auditLog';

function matchesSearch(entry, query) {
  if (!query) return true;
  const haystacks = [
    entry.entityLabel,
    entry.actorRole,
    entry.action,
    entry.entityType,
    ...entry.diff.flatMap((item) => [item.field, String(item.from ?? ''), String(item.to ?? '')]),
  ];
  return haystacks.some((value) => String(value).toLowerCase().includes(query));
}

export function useAuditLog() {
  const entries = useSyncExternalStore(subscribeAuditLog, getAuditLogSnapshot, getAuditLogSnapshot);

  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [entityFilter, setEntityFilter] = useState('all');

  const filteredEntries = useMemo(() => {
    const normalizedQuery = search.trim().toLowerCase();
    return entries.filter((entry) => {
      if (actionFilter !== 'all' && entry.action !== actionFilter) return false;
      if (entityFilter !== 'all' && entry.entityType !== entityFilter) return false;
      return matchesSearch(entry, normalizedQuery);
    });
  }, [entries, search, actionFilter, entityFilter]);

  const hasActiveFilters = search.trim() !== '' || actionFilter !== 'all' || entityFilter !== 'all';

  const resetFilters = useCallback(() => {
    setSearch('');
    setActionFilter('all');
    setEntityFilter('all');
  }, []);

  return {
    entries,
    filteredEntries,
    totalCount: entries.length,
    filteredCount: filteredEntries.length,
    search,
    setSearch,
    actionFilter,
    setActionFilter,
    entityFilter,
    setEntityFilter,
    hasActiveFilters,
    resetFilters,
  };
}
