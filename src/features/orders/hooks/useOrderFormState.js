import { useEffect, useMemo, useState } from 'react';
import {
  buildOrderPayload,
  createBlankItem,
  createInitialOrderForm,
  validateOrderForm,
} from '../utils/orderFormHelpers';

export function useOrderFormState({
  open,
  dialogRef,
  customers,
  products,
  submitting,
  onClose,
  onCreate,
}) {
  const [form, setForm] = useState(() => createInitialOrderForm(customers, products));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setForm(createInitialOrderForm(customers, products));
      setErrors({});
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, dialogRef, customers, products]);

  const productsByDbId = useMemo(() => {
    const map = new Map();
    for (const product of products) {
      if (product.dbId) map.set(product.dbId, product);
    }
    return map;
  }, [products]);

  const subtotal = useMemo(
    () =>
      form.items.reduce(
        (sum, item) =>
          sum + Math.max(0, Number(item.quantity) || 0) * Math.max(0, Number(item.unitPrice) || 0),
        0,
      ),
    [form.items],
  );
  const shipping = Math.max(0, Number(form.shipping) || 0);
  const discount = Math.max(0, Number(form.discount) || 0);
  const total = Math.max(0, subtotal + shipping - discount);

  function selectCustomer(dbId) {
    const match = customers.find((item) => item.dbId === dbId);
    setForm((cur) =>
      match
        ? {
            ...cur,
            customerId: match.dbId ?? '',
            customer: match.name,
            email: match.email,
            phone: match.phone ?? '',
          }
        : { ...cur, customerId: '' },
    );
  }

  function updateItem(index, patch) {
    setForm((cur) => ({
      ...cur,
      items: cur.items.map((item, idx) => (idx === index ? { ...item, ...patch } : item)),
    }));
  }

  function selectProductForItem(index, productDbId) {
    const product = products.find((item) => item.dbId === productDbId);
    if (!product) return updateItem(index, { productId: '' });
    updateItem(index, {
      productId: product.dbId ?? '',
      name: product.name,
      sku: product.sku,
      category: product.category,
      unitPrice: product.price,
    });
  }

  function addItem() {
    setForm((cur) => ({
      ...cur,
      items: [...cur.items, createBlankItem(products.find((p) => p.stock > 0) ?? products[0])],
    }));
  }

  function removeItem(index) {
    setForm((cur) => ({ ...cur, items: cur.items.filter((_, idx) => idx !== index) }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    const nextErrors = validateOrderForm(form, products);
    if (Object.keys(nextErrors).length) return setErrors(nextErrors);
    const result = await onCreate(buildOrderPayload(form, { subtotal, shipping, discount, total }));
    if (result?.ok) onClose();
    else if (result?.error) setErrors({ items: result.error });
  }

  return {
    form,
    setForm,
    errors,
    productsByDbId,
    subtotal,
    shipping,
    discount,
    total,
    selectCustomer,
    updateItem,
    selectProductForItem,
    addItem,
    removeItem,
    handleSubmit,
  };
}
