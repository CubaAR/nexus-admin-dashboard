import { useCallback, useState } from 'react';
import { useWorkspaceResource } from '../../../shared/api/useWorkspaceResource';
import { useDashboardStore } from '../../../store/useDashboardStore';

function getErrorMessage(error, fallback) {
  return error instanceof Error && error.message ? error.message : fallback;
}

export function useProducts() {
  const { items: products, loading, error, reload } = useWorkspaceResource('products');
  const createProductInStore = useDashboardStore((s) => s.createProduct);
  const updateProductInStore = useDashboardStore((s) => s.updateProduct);
  const deleteProductInStore = useDashboardStore((s) => s.deleteProduct);
  const [saving, setSaving] = useState(false);

  const addProduct = useCallback(
    async (product) => {
      setSaving(true);
      try {
        const created = await createProductInStore(product);
        return { ok: true, data: created };
      } catch (err) {
        return { ok: false, error: getErrorMessage(err, 'Could not add product.') };
      } finally {
        setSaving(false);
      }
    },
    [createProductInStore],
  );

  const updateProduct = useCallback(
    async (product) => {
      setSaving(true);
      try {
        const updated = await updateProductInStore(product);
        return { ok: true, data: updated };
      } catch (err) {
        return { ok: false, error: getErrorMessage(err, 'Could not update product.') };
      } finally {
        setSaving(false);
      }
    },
    [updateProductInStore],
  );

  const deleteProduct = useCallback(
    async (product) => {
      setSaving(true);
      try {
        await deleteProductInStore(product);
        return { ok: true };
      } catch (err) {
        return { ok: false, error: getErrorMessage(err, 'Could not delete product.') };
      } finally {
        setSaving(false);
      }
    },
    [deleteProductInStore],
  );

  return { products, loading, error, saving, reload, addProduct, updateProduct, deleteProduct };
}
