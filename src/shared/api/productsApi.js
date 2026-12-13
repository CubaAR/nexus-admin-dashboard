import { supabaseRestRequest } from './supabaseClient';

export function mapProductFromRow(row) {
  return {
    dbId: row.id,
    id: row.code,
    name: row.name,
    sku: row.sku,
    category: row.category,
    description: row.description,
    price: Number(row.price),
    stock: Number(row.stock),
    status: row.status,
    imageUrl: row.image_url || undefined,
  };
}

function mapProductToRow(product) {
  return {
    code: product.id,
    name: product.name,
    sku: product.sku,
    category: product.category,
    description: product.description,
    price: product.price,
    stock: product.stock,
    status: product.status,
    image_url: product.imageUrl || null,
  };
}

export async function fetchProducts({ signal } = {}) {
  const rows = await supabaseRestRequest('products?select=*&order=created_at.desc', { signal });
  return Array.isArray(rows) ? rows.map(mapProductFromRow) : [];
}

export async function createProductRecord(product) {
  const rows = await supabaseRestRequest('products', {
    method: 'POST',
    prefer: 'return=representation',
    body: mapProductToRow(product),
  });
  if (!Array.isArray(rows) || !rows.length) {
    throw new Error('Product was created, but no record was returned.');
  }
  return mapProductFromRow(rows[0]);
}

export async function updateProductRecord(product) {
  if (!product.dbId) {
    throw new Error('Missing database identifier for this product.');
  }
  const rows = await supabaseRestRequest(`products?id=eq.${encodeURIComponent(product.dbId)}`, {
    method: 'PATCH',
    prefer: 'return=representation',
    body: mapProductToRow(product),
  });
  if (!Array.isArray(rows) || !rows.length) {
    throw new Error('Product could not be found or updated.');
  }
  return mapProductFromRow(rows[0]);
}

export async function deleteProductRecord(dbId) {
  if (!dbId) {
    throw new Error('Missing database identifier for this product.');
  }
  await supabaseRestRequest(`products?id=eq.${encodeURIComponent(dbId)}`, {
    method: 'DELETE',
  });
}
