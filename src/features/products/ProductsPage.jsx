import { ManagementHeader } from '../../components/ui/ManagementHeader';
import { TablePageSkeleton } from '../../components/ui/RouteSkeletons';
import { useDelayedFlag } from '../../shared/hooks/useDelayedFlag';
import { useUiStore } from '../../store/useUiStore';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { ProductDialogs } from './components/ProductDialogs';
import { ProductsSummaryGrid } from './components/ProductsSummaryGrid';
import { useProductsView } from './hooks/useProductsView';

const PRODUCT_COLS = ['Product', 'SKU', 'Category', 'Price', 'Stock', 'Status'];

export function ProductsPage() {
  const notify = useUiStore((s) => s.notify);
  const view = useProductsView(notify);
  const showSkeleton = useDelayedFlag(view.loading && !view.products.length);

  return (
    <div className="management-page">
      <ManagementHeader
        title="Products"
        subtitle="Manage your catalog, pricing, and on-hand inventory."
      />
      {showSkeleton ? (
        <TablePageSkeleton columns={PRODUCT_COLS} rows={6} showToolbar />
      ) : view.loading && !view.products.length ? null : (
        <>
          <ProductsSummaryGrid summary={view.summary} />
          <ProductCatalogSection
            rows={view.rows}
            products={view.products}
            loading={view.loading}
            error={view.error}
            showSkeleton={showSkeleton}
            filters={view.filters}
            categories={view.summary.categories}
            page={view.page}
            bulk={view.bulk}
            form={view.form}
            tableRef={view.tableRef}
            onReload={() => void view.reload()}
            onUpdateFilter={view.updateFilter}
            onClearFilters={view.clearFilters}
            onSort={view.changeSort}
            onDelete={view.openDelete}
          />
        </>
      )}
      <ProductDialogs
        bulk={view.bulk}
        form={view.form}
        deleteTarget={view.deleteTarget}
        saving={view.saving}
        onCloseDelete={view.closeDelete}
        onConfirmDelete={view.confirmDelete}
      />
    </div>
  );
}
