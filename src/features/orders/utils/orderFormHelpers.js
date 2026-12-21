import { buildInitialStatusHistory } from './orderManagement';

export const PAYMENT_METHODS = [
  'UPI',
  'Credit Card',
  'Debit Card',
  'Net Banking',
  'Cash on Delivery (COD)',
  'Wallet',
  'Bank Transfer',
];

function nextItemKey() {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `item-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createBlankItem(product) {
  if (product) {
    return {
      key: nextItemKey(),
      productId: product.dbId ?? '',
      name: product.name,
      sku: product.sku,
      category: product.category,
      quantity: 1,
      unitPrice: product.price,
    };
  }
  return {
    key: nextItemKey(),
    productId: '',
    name: '',
    sku: '',
    category: '',
    quantity: 1,
    unitPrice: 0,
  };
}

export function createInitialOrderForm(customers, products) {
  const firstCustomer = customers[0] ?? null;
  const firstAvailableProduct =
    products.find((product) => product.stock > 0) ?? products[0] ?? null;
  return {
    customerId: firstCustomer?.dbId ?? '',
    customer: firstCustomer?.name ?? '',
    email: firstCustomer?.email ?? '',
    phone: firstCustomer?.phone ?? '',
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    orderStatus: 'Pending',
    shipping: 0,
    discount: 0,
    shippingAddress: '',
    items: [createBlankItem(firstAvailableProduct)],
  };
}

export function validateOrderForm(form, products) {
  const errors = {};
  if (form.customer.trim().length < 2) {
    errors.customer = 'Enter a customer name with at least 2 characters.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid customer email address.';
  }
  if (form.shippingAddress.trim().length < 5) {
    errors.shippingAddress = 'Enter a shipping address.';
  }
  if (!Number.isFinite(Number(form.shipping)) || Number(form.shipping) < 0) {
    errors.shipping = 'Shipping must be zero or greater.';
  }
  if (!Number.isFinite(Number(form.discount)) || Number(form.discount) < 0) {
    errors.discount = 'Discount must be zero or greater.';
  }
  if (!form.items.length) {
    errors.items = 'Add at least one item to the order.';
    return errors;
  }

  const invalidItem = form.items.some(
    (item) =>
      item.name.trim().length < 2 ||
      item.sku.trim().length < 2 ||
      item.category.trim().length < 2 ||
      !Number.isInteger(Number(item.quantity)) ||
      Number(item.quantity) <= 0 ||
      !Number.isFinite(Number(item.unitPrice)) ||
      Number(item.unitPrice) < 0,
  );
  if (invalidItem) {
    errors.items = 'Each line item requires name, SKU, category, quantity ≥ 1, and valid price.';
    return errors;
  }

  const productsByDbId = new Map();
  for (const product of products) {
    if (product.dbId) productsByDbId.set(product.dbId, product);
  }

  const requestedByProduct = new Map();
  for (const item of form.items) {
    if (!item.productId) continue;
    requestedByProduct.set(
      item.productId,
      (requestedByProduct.get(item.productId) ?? 0) + Number(item.quantity),
    );
  }

  for (const [productId, requestedQty] of requestedByProduct.entries()) {
    const product = productsByDbId.get(productId);
    if (!product) continue;
    if (product.stock <= 0) {
      errors.items = `${product.name} (${product.sku}) is out of stock.`;
      break;
    }
    if (requestedQty > product.stock) {
      errors.items = `Requested quantity for ${product.name} (${requestedQty}) exceeds available stock (${product.stock}).`;
      break;
    }
  }

  return errors;
}

export function buildOrderPayload(form, { subtotal, shipping, discount, total }) {
  const now = new Date();
  return {
    id: `NX-${Date.now().toString().slice(-6)}`,
    customerId: form.customerId || undefined,
    customer: form.customer.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    date: now,
    subtotal,
    shipping,
    discount,
    amount: total,
    paymentMethod: form.paymentMethod,
    paymentStatus: form.paymentStatus,
    orderStatus: form.orderStatus,
    shippingAddress: form.shippingAddress.trim(),
    statusHistory: buildInitialStatusHistory(form.orderStatus, now),
    items: form.items.map((item) => ({
      productId: item.productId || undefined,
      name: item.name.trim(),
      sku: item.sku.trim(),
      category: item.category.trim(),
      quantity: Number(item.quantity),
      unitPrice: Number(item.unitPrice),
    })),
  };
}
