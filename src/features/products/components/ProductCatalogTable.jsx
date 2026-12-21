import { Package } from 'lucide-react';
import { EmptyState } from '../../../components/ui/EmptyState';
import { ProductCatalogFooter } from './ProductCatalogFooter';
import { ProductCatalogHeader } from './ProductCatalogHeader';
import { ProductCatalogRow } from './ProductCatalogRow';

export function ProductCatalogTable({
  products,
  totalCount = products.length,
  page,
  pageSize,
  pageCount,
  selectedIds = new Set(),
  onToggleSelect,
  onToggleSelectAll,
  onSort,
  onPageChange,
  onEdit,
  onDelete,
  onClear,
}) {
  const pageProducts = products.slice(page * pageSize, (page + 1) * pageSize);
  const allSelected = pageProducts.length > 0 && pageProducts.every((p) => selectedIds.has(p.id));

  return (
    <section
      className="border-t border-slate-200 dark:border-zinc-800"
      aria-label="Product catalog list"
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <ProductCatalogHeader
            allSelected={allSelected}
            hasRows={pageProducts.length > 0}
            onToggleSelectAll={() => onToggleSelectAll?.(pageProducts)}
            onSort={onSort}
          />
          <tbody>
            {pageProducts.map((product) => (
              <ProductCatalogRow
                key={product.id}
                product={product}
                checked={selectedIds.has(product.id)}
                onToggleSelect={onToggleSelect}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
      {products.length === 0 ? (
        <div className="p-4">
          <EmptyState
            variant={totalCount > 0 ? 'filtered' : 'first-use'}
            activeFilters={totalCount > 0}
            icon={Package}
            title={totalCount ? 'No products match these filters' : 'No products yet'}
            description={
              totalCount
                ? 'Try adjusting your search or filter selections.'
                : 'Add your first product to track pricing and stock.'
            }
            onClearFilters={totalCount > 0 ? onClear : undefined}
          />
        </div>
      ) : (
        <ProductCatalogFooter
          total={products.length}
          page={page}
          pageSize={pageSize}
          pageCount={pageCount}
          onPageChange={onPageChange}
        />
      )}
    </section>
  );
}
