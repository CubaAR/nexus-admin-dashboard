import { Plus } from 'lucide-react';
import { Can } from '../../../components/ui/Can';
import { TablePageSkeleton } from '../../../components/ui/RouteSkeletons';
import { MANAGEMENT_PAGE_SIZE } from '../../../shared/constants/management';
import { ProductCatalogTable } from './ProductCatalogTable';
import { ProductToolbar } from './ProductToolbar';

const PRODUCT_COLUMNS = ['Product', 'SKU', 'Category', 'Price', 'Stock', 'Status'];

export function ProductCatalogSection({
  rows,
  products,
  loading,
  error,
  showSkeleton,
  filters,
  categories,
  page,
  bulk,
  form,
  tableRef,
  onReload,
  onUpdateFilter,
  onClearFilters,
  onSort,
  onDelete,
}) {
  return (
    <section className="orders-management-panel transition-all duration-200 hover:border-indigo-300/80 dark:hover:border-indigo-500/40 hover:shadow-sm">
      <div className="orders-panel-heading product-panel-heading">
        <div>
          <h2>Product catalog</h2>
          <p>
            {rows.length} products match your filters · valuation uses unit price × on-hand stock
          </p>
        </div>
        <Can perform="write">
          <button
            type="button"
            className="orders-export-button transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
            onClick={form.openCreate}
            disabled={loading}
          >
            <Plus size={15} /> Add product
          </button>
        </Can>
      </div>
      <ProductToolbar
        query={filters.query}
        category={filters.category}
        status={filters.status}
        lowOnly={filters.lowOnly}
        categories={categories}
        onQueryChange={onUpdateFilter(filters.setQuery)}
        onCategoryChange={onUpdateFilter(filters.setCategory)}
        onStatusChange={onUpdateFilter(filters.setStatus)}
        onLowOnlyChange={onUpdateFilter(filters.setLowOnly)}
        onClear={onClearFilters}
      />
      {error && (
        <div className="auth-alert auth-alert-error" role="alert">
          <span>{error} </span>
          <button
            type="button"
            className="orders-clear-button transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
            onClick={onReload}
          >
            Retry
          </button>
        </div>
      )}
      {showSkeleton ? (
        <TablePageSkeleton columns={PRODUCT_COLUMNS} rows={6} />
      ) : loading && !products.length ? null : (
        <div ref={tableRef}>
          <ProductCatalogTable
            products={rows}
            totalCount={products.length}
            page={page.page}
            pageSize={MANAGEMENT_PAGE_SIZE}
            pageCount={page.pageCount}
            selectedIds={bulk.selectedIds}
            onToggleSelect={bulk.toggleSelect}
            onToggleSelectAll={bulk.toggleSelectAll}
            onSort={onSort}
            onPageChange={page.setPage}
            onEdit={form.openEdit}
            onDelete={onDelete}
            onClear={onClearFilters}
          />
        </div>
      )}
    </section>
  );
}
