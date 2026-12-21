import { useEffect, useMemo, useRef, useState } from 'react';
import { MANAGEMENT_PAGE_SIZE } from '../../../shared/constants/management';
import { useDelayedFlag } from '../../../shared/hooks/useDelayedFlag';
import { useTableKeyboardNavigation } from '../../../shared/hooks/useTableKeyboardNavigation';
import { filterAndSortProducts, summarizeProducts } from '../utils/productManagement';
import { useProductBulkActions } from './useProductBulkActions';
import { useProductDialogs } from './useProductDialogs';
import { useProductFilters } from './useProductFilters';
import { useProductForm } from './useProductForm';
import { useProductPagination } from './useProductPagination';
import { useProducts } from './useProducts';

export function useProductsView(notify) {
  const { products, loading, error, saving, reload, addProduct, updateProduct, deleteProduct } =
    useProducts();
  const showSkeleton = useDelayedFlag(loading && !products.length);
  const filters = useProductFilters();
  const [sort, setSort] = useState({ key: 'name', desc: false });
  const { deleteTarget, openDelete, closeDelete } = useProductDialogs();
  const tableRef = useRef(null);
  const { query, category, status, lowOnly } = filters;

  const rows = useMemo(
    () => filterAndSortProducts(products, { query, category, status, lowOnly }, sort),
    [products, query, category, status, lowOnly, sort],
  );
  const summary = useMemo(() => summarizeProducts(products), [products]);
  const page = useProductPagination(rows.length, MANAGEMENT_PAGE_SIZE);
  const resetPage = page.resetPage;
  useEffect(() => resetPage(), [query, resetPage]);

  const pageRows = useMemo(
    () => rows.slice(page.page * MANAGEMENT_PAGE_SIZE, (page.page + 1) * MANAGEMENT_PAGE_SIZE),
    [rows, page.page],
  );
  const form = useProductForm(
    products,
    (product, isEditing) => (isEditing ? updateProduct(product) : addProduct(product)),
    (message, saved) => notify(message, saved ? 'success' : 'error'),
  );
  const bulk = useProductBulkActions({
    products,
    updateProduct,
    deleteProduct,
    notify,
    onDeleted: resetPage,
  });

  useTableKeyboardNavigation({
    items: pageRows,
    containerRef: tableRef,
    isModalOpen: form.isOpen || Boolean(deleteTarget),
    onOpenItem: form.openEdit,
    onCloseModal: () => (deleteTarget ? closeDelete() : form.close()),
  });

  const updateFilter = (setter) => (value) => {
    setter(value);
    resetPage();
  };
  const changeSort = (key) => {
    setSort((current) => ({ key, desc: current.key === key ? !current.desc : key !== 'name' }));
    resetPage();
  };
  const clearFilters = () => {
    filters.clearFilters();
    resetPage();
  };
  async function confirmDelete() {
    if (!deleteTarget) return;
    const deletedName = deleteTarget.name;
    const result = await deleteProduct(deleteTarget);
    if (!result.ok) return notify(result.error || 'Could not delete product.', 'error');
    closeDelete();
    resetPage();
    notify(`${deletedName} deleted from inventory.`);
  }

  return {
    products,
    rows,
    summary,
    loading,
    error,
    saving,
    showSkeleton,
    filters,
    page,
    form,
    bulk,
    deleteTarget,
    tableRef,
    reload,
    openDelete,
    closeDelete,
    updateFilter,
    changeSort,
    clearFilters,
    confirmDelete,
  };
}
