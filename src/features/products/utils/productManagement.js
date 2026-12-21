import { LOW_STOCK_THRESHOLD } from '../../../shared/constants/management';
export const blankProductForm = {
  name: '',
  sku: '',
  category: '',
  description: '',
  price: 0,
  stock: 0,
  status: 'Active',
  imageUrl: '',
};
export function parseProductForm(data) {
  return {
    name: String(data.get('name') ?? '').trim(),
    sku: String(data.get('sku') ?? '').trim(),
    category: String(data.get('category') ?? '').trim(),
    description: String(data.get('description') ?? '').trim(),
    price: Number(data.get('price')),
    stock: Number(data.get('stock')),
    status: String(data.get('status')),
    imageUrl: String(data.get('imageUrl') ?? '').trim(),
  };
}
export function validateProductForm(values, products, editingId) {
  const errors = {};
  if (values.name.length < 2 || values.name.length > 80)
    errors.name = 'Enter a product name between 2 and 80 characters';
  if (values.sku.length < 2 || values.sku.length > 32)
    errors.sku = 'Enter an SKU between 2 and 32 characters';
  if (values.category.length < 2 || values.category.length > 40)
    errors.category = 'Enter a category between 2 and 40 characters';
  if (values.description.length < 8 || values.description.length > 300)
    errors.description = 'Enter a description between 8 and 300 characters';
  if (!Number.isFinite(values.price) || values.price <= 0 || values.price > 1_000_000)
    errors.price = 'Price must be greater than zero and at most ₹10,00,000';
  if (!Number.isInteger(values.stock) || values.stock < 0 || values.stock > 1_000_000)
    errors.stock = 'Stock must be a whole number from 0 to 1,000,000';
  if (!['Active', 'Draft', 'Archived'].includes(values.status))
    errors.status = 'Choose a valid product status';
  if (values.imageUrl && !/^https?:\/\//i.test(values.imageUrl))
    errors.imageUrl = 'Enter a valid http(s) image URL';
  if (
    !Object.keys(errors).length &&
    products.some(
      (product) =>
        product.id !== editingId && product.sku.trim().toLowerCase() === values.sku.toLowerCase(),
    )
  ) {
    errors.sku = 'A product with this SKU already exists';
  }
  return errors;
}
export function createProduct(values, id) {
  return { ...values, id, imageUrl: values.imageUrl || undefined };
}
export function filterAndSortProducts(products, filters, sort) {
  const query = filters.query.trim().toLowerCase();
  return products
    .filter(
      (product) =>
        (!query || `${product.name} ${product.sku}`.toLowerCase().includes(query)) &&
        (filters.category === 'All categories' || filters.category === product.category) &&
        (filters.status === 'All statuses' || filters.status === product.status) &&
        (!filters.lowOnly || (product.stock > 0 && product.stock <= LOW_STOCK_THRESHOLD)),
    )
    .sort((first, second) => {
      const value = (product) =>
        sort.key === 'name'
          ? product.name.toLowerCase()
          : sort.key === 'price'
            ? product.price
            : sort.key === 'stock'
              ? product.stock
              : product.price * product.stock;
      const firstValue = value(first);
      const secondValue = value(second);
      const comparison = firstValue > secondValue ? 1 : firstValue < secondValue ? -1 : 0;
      return sort.desc ? -comparison : comparison;
    });
}
export function summarizeProducts(products) {
  const categories = new Set();
  let active = 0;
  let lowStock = 0;
  let inventoryValue = 0;
  for (const product of products) {
    categories.add(product.category);
    if (product.status === 'Active') active += 1;
    if (product.stock > 0 && product.stock <= LOW_STOCK_THRESHOLD) lowStock += 1;
    inventoryValue += product.price * product.stock;
  }
  return {
    total: products.length,
    active,
    lowStock,
    inventoryValue,
    categories: [...categories].sort(),
  };
}
