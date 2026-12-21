import { useState } from 'react';
import {
  blankProductForm,
  createProduct,
  parseProductForm,
  validateProductForm,
} from '../utils/productManagement';

export function useProductForm(products, saveProduct, onSaved) {
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [values, setValues] = useState(blankProductForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function openCreate() {
    setEditing(null);
    setErrors({});
    setValues(blankProductForm);
    setIsOpen(true);
  }

  function openEdit(product) {
    setEditing(product);
    setErrors({});
    setValues({ ...product, imageUrl: product.imageUrl ?? '' });
    setIsOpen(true);
  }

  function close() {
    if (submitting) return;
    setIsOpen(false);
  }

  async function submit(event) {
    event.preventDefault();
    if (submitting) return;
    const productValues = parseProductForm(new FormData(event.currentTarget));
    const nextErrors = validateProductForm(productValues, products, editing?.id);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const baseProduct = createProduct(
      productValues,
      editing?.id ?? `PRD-${Date.now().toString().slice(-7)}`,
    );
    const product = editing?.dbId ? { ...baseProduct, dbId: editing.dbId } : baseProduct;
    const isEditing = Boolean(editing);

    setSubmitting(true);
    try {
      const result = await saveProduct(product, isEditing);
      if (!result?.ok) {
        if (result?.error && result.error.toLowerCase().includes('sku')) {
          setErrors({ sku: result.error });
        }
        onSaved(result?.error || 'Could not save product.', false);
        return;
      }
      setErrors({});
      setIsOpen(false);
      onSaved(isEditing ? 'Product updated.' : 'Product added.', true);
    } finally {
      setSubmitting(false);
    }
  }

  return { isOpen, editing, values, errors, submitting, openCreate, openEdit, close, submit };
}
