import { useMemo, useState } from 'react';

function escapeCsvCell(value) {
  const str = String(value ?? '');
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

export function useProductBulkActions({
  products,
  updateProduct,
  deleteProduct,
  notify,
  onDeleted,
}) {
  const [selectedIds, setSelectedIds] = useState(() => new Set());
  const [busy, setBusy] = useState(false);

  const selectedProducts = useMemo(
    () => products.filter((product) => selectedIds.has(product.id)),
    [products, selectedIds],
  );

  function toggleSelect(id) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleSelectAll(pageProducts) {
    const pageIds = pageProducts.map((product) => product.id);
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

  async function restockSelected() {
    if (!selectedProducts.length) return;
    setBusy(true);
    let updated = 0;
    for (const product of selectedProducts) {
      const nextStock = (Number(product.stock) || 0) + 10;
      const result = await updateProduct({ ...product, stock: nextStock });
      if (result?.ok) updated += 1;
    }
    setBusy(false);
    clearSelection();
    notify(
      updated
        ? `Restocked ${updated} product${updated === 1 ? '' : 's'} by +10 units.`
        : 'Could not restock selected products.',
      updated ? 'success' : 'error',
    );
  }

  function exportSelected() {
    if (!selectedProducts.length) return;
    try {
      const headers = ['ID', 'Name', 'SKU', 'Category', 'Price', 'Stock', 'Status'];
      const rows = selectedProducts.map((p) =>
        [p.id, p.name, p.sku ?? '', p.category ?? '', p.price ?? 0, p.stock ?? 0, p.status ?? '']
          .map(escapeCsvCell)
          .join(','),
      );
      const blob = new Blob([[headers.join(','), ...rows].join('\n')], {
        type: 'text/csv;charset=utf-8;',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'products-selected.csv';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      notify(
        `Exported ${selectedProducts.length} selected product${selectedProducts.length === 1 ? '' : 's'}.`,
      );
    } catch {
      notify('The CSV export could not be downloaded. Please try again.', 'error');
    }
  }

  async function deleteSelected() {
    if (!selectedProducts.length) return;
    setBusy(true);
    let deleted = 0;
    for (const product of selectedProducts) {
      const result = await deleteProduct(product);
      if (result?.ok) deleted += 1;
    }
    setBusy(false);
    clearSelection();
    if (deleted) onDeleted?.();
    notify(
      deleted
        ? `Deleted ${deleted} product${deleted === 1 ? '' : 's'} from inventory.`
        : 'Could not delete selected products.',
      deleted ? 'success' : 'error',
    );
  }

  return {
    selectedIds,
    busy,
    toggleSelect,
    toggleSelectAll,
    clearSelection,
    restockSelected,
    exportSelected,
    deleteSelected,
  };
}
