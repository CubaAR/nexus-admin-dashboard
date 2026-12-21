import { Package } from 'lucide-react';
import { TableSortButton } from '../../../components/data-display/TableSortButton';
import { EmptyState } from '../../../components/ui/EmptyState';
import { ProductCatalogFooter } from './ProductCatalogFooter';
import { ProductsTableRow } from './ProductsTableRow';

export function ProductsTable({
  products,
  totalCount = products.length,
  page,
  pageSize,
  pageCount,
  onSort,
  onPageChange,
  onEdit,
  onDelete,
  onClear,
}) {
  const start = page * pageSize;
  const visible = products.slice(start, start + pageSize);

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-y border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400">
              <th className="py-2.5 pl-4 pr-3">
                <TableSortButton label="Product" onClick={() => onSort('name')} />
              </th>
              <th className="py-2.5 px-3">SKU</th>
              <th className="py-2.5 px-3">Category</th>
              <th className="py-2.5 px-3 text-right">
                <TableSortButton label="Unit price" onClick={() => onSort('price')} />
              </th>
              <th className="py-2.5 px-3 text-right">
                <TableSortButton label="Stock" onClick={() => onSort('stock')} />
              </th>
              <th className="py-2.5 px-3 text-right">
                <TableSortButton label="Inventory value" onClick={() => onSort('value')} />
              </th>
              <th className="py-2.5 px-3 text-center">Status</th>
              <th className="py-2.5 pl-3 pr-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((product) => (
              <ProductsTableRow
                key={product.id}
                product={product}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
        {products.length === 0 && (
          <div className="p-4">
            <EmptyState
              variant={totalCount > 0 ? 'filtered' : 'first-use'}
              activeFilters={totalCount > 0}
              icon={Package}
              title={totalCount ? 'No products found' : 'No products yet'}
              description={
                totalCount
                  ? 'Try changing your search or filters.'
                  : 'Add your first product to start managing pricing and inventory.'
              }
              onClearFilters={totalCount > 0 ? onClear : undefined}
            />
          </div>
        )}
      </div>
      <ProductCatalogFooter
        total={products.length}
        page={page}
        pageSize={pageSize}
        pageCount={pageCount}
        onPageChange={onPageChange}
      />
    </>
  );
}
