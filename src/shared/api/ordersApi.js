import { toSafeIsoString, toValidDate } from '../utils/formatters';
import { mapProductFromRow } from './productsApi';
import { ApiError, supabaseRestRequest } from './supabaseClient';

function mapOrderItemFromRow(item) {
  return {
    id: item.id,
    productId: item.product_id ?? undefined,
    name: item.product_name,
    sku: item.sku,
    category: item.category,
    quantity: Number(item.quantity),
    unitPrice: Number(item.unit_price),
  };
}

function normalizeStatusHistory(rawHistory, orderStatus, fallbackDate) {
  const fallbackIso = toSafeIsoString(fallbackDate, new Date().toISOString());
  if (!Array.isArray(rawHistory) || !rawHistory.length) {
    return [{ status: orderStatus || 'Pending', at: fallbackIso, timestamp: fallbackIso }];
  }
  return rawHistory
    .filter((entry) => entry && typeof entry === 'object')
    .map((entry) => {
      const rawTimestamp =
        entry.at ??
        entry.timestamp ??
        entry.changedAt ??
        entry.date ??
        entry.createdAt ??
        entry.created_at;
      const iso = toSafeIsoString(rawTimestamp, fallbackIso);
      return {
        ...entry,
        status: entry.status || orderStatus || 'Pending',
        at: iso,
        timestamp: iso,
      };
    });
}

export function mapOrderFromRow(row) {
  const orderDate = toValidDate(
    row.order_date ?? row.orderDate ?? row.created_at ?? row.createdAt,
    new Date(),
  );
  return {
    dbId: row.id,
    id: row.order_number,
    customerId: row.customer_id ?? undefined,
    customer: row.customer_name,
    email: row.customer_email,
    phone: row.customer_phone ?? '',
    date: orderDate,
    orderDate,
    createdAt: toValidDate(row.created_at ?? row.createdAt, orderDate),
    amount: Number(row.amount),
    subtotal: Number(row.subtotal),
    shipping: Number(row.shipping ?? 0),
    discount: Number(row.discount ?? 0),
    paymentMethod: row.payment_method,
    paymentStatus: row.payment_status,
    orderStatus: row.order_status,
    shippingAddress: row.shipping_address,
    statusHistory: normalizeStatusHistory(row.status_history, row.order_status, orderDate),
    items: Array.isArray(row.order_items) ? row.order_items.map(mapOrderItemFromRow) : [],
  };
}

function aggregateItemQuantities(items) {
  const totals = new Map();
  for (const item of items ?? []) {
    if (!item?.productId) continue;
    const qty = Number(item.quantity);
    if (!Number.isFinite(qty) || qty <= 0) continue;
    totals.set(item.productId, (totals.get(item.productId) ?? 0) + qty);
  }
  return totals;
}

async function rollbackStockChanges(appliedChanges) {
  for (let index = appliedChanges.length - 1; index >= 0; index -= 1) {
    const { productId, previousStock } = appliedChanges[index];
    await supabaseRestRequest(`products?id=eq.${encodeURIComponent(productId)}`, {
      method: 'PATCH',
      body: { stock: previousStock },
    }).catch(() => undefined);
  }
}

async function adjustInventoryForItems(items, direction) {
  const quantities = aggregateItemQuantities(items);
  if (!quantities.size) return { updatedProducts: [], appliedChanges: [] };

  const appliedChanges = [];
  const updatedProducts = [];

  try {
    for (const [productId, quantity] of quantities.entries()) {
      const rows = await supabaseRestRequest(
        `products?id=eq.${encodeURIComponent(productId)}&select=*`,
      );
      if (!Array.isArray(rows) || !rows.length) {
        continue;
      }
      const currentRow = rows[0];
      const currentStock = Number(currentRow.stock);
      const nextStock = currentStock + direction * quantity;

      if (direction < 0 && nextStock < 0) {
        throw new ApiError(
          `Insufficient stock for ${currentRow.name} (${currentRow.sku}): requested ${quantity}, available ${currentStock}.`,
        );
      }

      const patchedRows = await supabaseRestRequest(
        `products?id=eq.${encodeURIComponent(productId)}&stock=eq.${currentStock}`,
        {
          method: 'PATCH',
          prefer: 'return=representation',
          body: { stock: Math.max(0, nextStock) },
        },
      );

      if (!Array.isArray(patchedRows) || !patchedRows.length) {
        throw new ApiError(
          `Stock for ${currentRow.name} changed concurrently. Please refresh and try again.`,
        );
      }

      appliedChanges.push({ productId, previousStock: currentStock });
      updatedProducts.push(mapProductFromRow(patchedRows[0]));
    }
    return { updatedProducts, appliedChanges };
  } catch (error) {
    await rollbackStockChanges(appliedChanges);
    throw error;
  }
}

export async function fetchOrders({ signal } = {}) {
  const rows = await supabaseRestRequest('orders?select=*,order_items(*)&order=order_date.desc', {
    signal,
  });
  return Array.isArray(rows) ? rows.map(mapOrderFromRow) : [];
}

export async function createOrderRecord(order) {
  // Verify available stock before inserting the order record.
  const quantities = aggregateItemQuantities(order.items);
  for (const [productId, quantity] of quantities.entries()) {
    const rows = await supabaseRestRequest(
      `products?id=eq.${encodeURIComponent(productId)}&select=id,name,sku,stock`,
    );
    if (!Array.isArray(rows) || !rows.length) {
      throw new ApiError('One of the selected catalog products no longer exists.');
    }
    const current = rows[0];
    if (Number(current.stock) < quantity) {
      throw new ApiError(
        `Insufficient stock for ${current.name} (${current.sku}): requested ${quantity}, available ${current.stock}.`,
      );
    }
  }

  const orderDateIso = toSafeIsoString(order.date, new Date().toISOString());
  const orderRows = await supabaseRestRequest('orders', {
    method: 'POST',
    prefer: 'return=representation',
    body: {
      order_number: order.id,
      customer_id: order.customerId || null,
      customer_name: order.customer,
      customer_email: order.email,
      customer_phone: order.phone || '',
      order_date: orderDateIso,
      subtotal: order.subtotal,
      shipping: order.shipping,
      discount: order.discount,
      amount: order.amount,
      payment_method: order.paymentMethod,
      payment_status: order.paymentStatus,
      order_status: order.orderStatus,
      shipping_address: order.shippingAddress,
      status_history: order.statusHistory,
    },
  });

  if (!Array.isArray(orderRows) || !orderRows.length) {
    throw new Error('Order was created, but no record was returned.');
  }

  const createdOrder = orderRows[0];

  try {
    const itemPayloads = order.items.map((item) => ({
      order_id: createdOrder.id,
      product_id: item.productId || null,
      product_name: item.name,
      sku: item.sku,
      category: item.category,
      quantity: item.quantity,
      unit_price: item.unitPrice,
    }));

    const createdItems = await supabaseRestRequest('order_items', {
      method: 'POST',
      prefer: 'return=representation',
      body: itemPayloads,
    });

    const mappedItems = Array.isArray(createdItems) ? createdItems : [];
    let updatedProducts = [];
    if (order.orderStatus !== 'Cancelled') {
      const stockResult = await adjustInventoryForItems(order.items, -1);
      updatedProducts = stockResult.updatedProducts;
    }

    return {
      order: mapOrderFromRow({
        ...createdOrder,
        order_items: mappedItems,
      }),
      updatedProducts,
    };
  } catch (error) {
    // Roll back the order header (cascades to order_items) if items or stock deduction fail.
    await supabaseRestRequest(`orders?id=eq.${encodeURIComponent(createdOrder.id)}`, {
      method: 'DELETE',
    }).catch(() => undefined);
    throw error;
  }
}

export async function updateOrderStatusRecord(orderOrDbId, orderStatus, statusHistory) {
  const isOrderObject = orderOrDbId && typeof orderOrDbId === 'object';
  const dbId = isOrderObject ? orderOrDbId.dbId : orderOrDbId;
  if (!dbId) {
    throw new Error('Missing database identifier for this order.');
  }

  let previousStatus = isOrderObject ? orderOrDbId.orderStatus : null;
  let previousHistory = isOrderObject ? orderOrDbId.statusHistory : null;
  let items = isOrderObject ? orderOrDbId.items : null;

  if (!previousStatus || !items) {
    const existingRows = await supabaseRestRequest(
      `orders?id=eq.${encodeURIComponent(dbId)}&select=*,order_items(*)`,
    );
    if (!Array.isArray(existingRows) || !existingRows.length) {
      throw new Error('Order could not be found.');
    }
    const existing = mapOrderFromRow(existingRows[0]);
    previousStatus = existing.orderStatus;
    previousHistory = existing.statusHistory;
    items = existing.items;
  }

  const movingToCancelled = previousStatus !== 'Cancelled' && orderStatus === 'Cancelled';
  const movingOutOfCancelled = previousStatus === 'Cancelled' && orderStatus !== 'Cancelled';

  let stockResult = { updatedProducts: [], appliedChanges: [] };
  if (movingToCancelled) {
    stockResult = await adjustInventoryForItems(items, 1);
  } else if (movingOutOfCancelled) {
    stockResult = await adjustInventoryForItems(items, -1);
  }

  try {
    const rows = await supabaseRestRequest(
      `orders?id=eq.${encodeURIComponent(dbId)}&select=*,order_items(*)`,
      {
        method: 'PATCH',
        prefer: 'return=representation',
        body: {
          order_status: orderStatus,
          status_history: statusHistory,
        },
      },
    );
    if (!Array.isArray(rows) || !rows.length) {
      throw new Error('Order could not be found or updated.');
    }
    return {
      order: mapOrderFromRow(rows[0]),
      updatedProducts: stockResult.updatedProducts,
      previousHistory,
    };
  } catch (error) {
    if (stockResult.appliedChanges.length) {
      await rollbackStockChanges(stockResult.appliedChanges);
    }
    throw error;
  }
}
