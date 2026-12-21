import { useMemo, useState } from 'react';
import { downloadOrdersCsv } from '../utils/orderManagement';

export function useOrderBulkActions({ orders, updateStatus, notify, onSelectDeleted }) {
  const [selectedIds, setSelectedIds] = useState(() => new Set());
  const [deletedIds, setDeletedIds] = useState(() => new Set());
  const [busy, setBusy] = useState(false);

  const selectedOrders = useMemo(
    () => orders.filter((order) => selectedIds.has(order.id)),
    [orders, selectedIds],
  );

  function toggleSelect(id) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleSelectAll(pageOrders) {
    const pageIds = pageOrders.map((order) => order.id);
    const allSelected = pageIds.length > 0 && pageIds.every((id) => selectedIds.has(id));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      pageIds.forEach((id) => (allSelected ? next.delete(id) : next.add(id)));
      return next;
    });
  }

  function clearSelection() {
    setSelectedIds(new Set());
  }

  async function markShipped() {
    if (!selectedOrders.length) return;
    setBusy(true);
    let updated = 0;
    for (const order of selectedOrders) {
      if (order.orderStatus === 'Shipped' || order.orderStatus === 'Cancelled') continue;
      const res = await updateStatus(order.id, 'Shipped');
      if (res?.saved) updated += 1;
    }
    setBusy(false);
    clearSelection();
    notify(
      updated
        ? `Marked ${updated} order${updated === 1 ? '' : 's'} as Shipped.`
        : 'No selected orders could be marked Shipped.',
      updated ? 'success' : 'error',
    );
  }

  function exportSelected() {
    if (!selectedOrders.length) return;
    try {
      downloadOrdersCsv(selectedOrders);
      notify(
        `Exported ${selectedOrders.length} selected order${selectedOrders.length === 1 ? '' : 's'}.`,
      );
    } catch {
      notify('The CSV export could not be downloaded. Please try again.', 'error');
    }
  }

  function deleteSelected() {
    if (!selectedOrders.length) return;
    const idsToDelete = selectedOrders.map((o) => o.id);
    setDeletedIds((prev) => {
      const next = new Set(prev);
      idsToDelete.forEach((id) => next.add(id));
      return next;
    });
    onSelectDeleted?.(idsToDelete);
    clearSelection();
    notify(`Deleted ${idsToDelete.length} order${idsToDelete.length === 1 ? '' : 's'}.`);
  }

  return {
    selectedIds,
    deletedIds,
    busy,
    toggleSelect,
    toggleSelectAll,
    clearSelection,
    markShipped,
    exportSelected,
    deleteSelected,
  };
}
