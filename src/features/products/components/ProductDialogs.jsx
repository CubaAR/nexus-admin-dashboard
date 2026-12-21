import { ProductDeleteDialog } from './ProductDeleteDialog';
import { ProductFormDialog } from './ProductFormDialog';
import { ProductsBulkBar } from './ProductsBulkBar';

export function ProductDialogs({
  bulk,
  form,
  deleteTarget,
  saving,
  onCloseDelete,
  onConfirmDelete,
}) {
  return (
    <>
      <ProductsBulkBar
        count={bulk.selectedIds.size}
        busy={bulk.busy}
        onClear={bulk.clearSelection}
        onRestock={() => void bulk.restockSelected()}
        onExport={bulk.exportSelected}
        onDelete={() => void bulk.deleteSelected()}
      />
      <ProductFormDialog
        open={form.isOpen}
        editing={Boolean(form.editing)}
        values={form.values}
        errors={form.errors}
        submitting={form.submitting}
        onClose={form.close}
        onSubmit={form.submit}
      />
      <ProductDeleteDialog
        product={deleteTarget}
        deleting={saving}
        onClose={onCloseDelete}
        onConfirm={() => void onConfirmDelete()}
      />
    </>
  );
}
