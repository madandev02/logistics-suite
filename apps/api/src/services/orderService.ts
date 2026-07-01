import { query } from './db.js';

export async function listOrders() {
  const result = await query(
    `
    SELECT
      o.id,
      o.order_number,
      o.destination,
      o.priority,
      o.delivery_date,
      o.status,
      o.notes,
      c.company_name AS client_name,
      w.warehouse_name,
      COUNT(oi.id)::int AS item_count
    FROM orders o
    JOIN clients c ON c.id = o.client_id
    JOIN warehouses w ON w.id = o.warehouse_id
    LEFT JOIN order_items oi ON oi.order_id = o.id
    WHERE o.cancelled_at IS NULL
    GROUP BY o.id, c.company_name, w.warehouse_name
    ORDER BY o.created_at DESC
    `
  );

  return result.rows;
}

export async function getOrderById(id: string) {
  const orderResult = await query(
    `
    SELECT
      o.*,
      c.company_name AS client_name,
      c.contact_person,
      c.phone AS client_phone,
      c.email AS client_email,
      w.warehouse_name,
      w.location AS warehouse_location
    FROM orders o
    JOIN clients c ON c.id = o.client_id
    JOIN warehouses w ON w.id = o.warehouse_id
    WHERE o.id = $1
    LIMIT 1
    `,
    [id]
  );

  const itemsResult = await query(
    `
    SELECT oi.id, oi.quantity, oi.unit_weight_kg, p.product_name, p.sku, p.barcode
    FROM order_items oi
    JOIN products p ON p.id = oi.product_id
    WHERE oi.order_id = $1
    ORDER BY p.product_name
    `,
    [id]
  );

  return {
    order: orderResult.rows[0] ?? null,
    items: itemsResult.rows
  };
}

export async function createOrder(payload: {
  orderNumber: string;
  clientId: string;
  warehouseId: string;
  destination: string;
  priority: string;
  deliveryDate: string;
  notes?: string | undefined;
  createdBy?: string;
  items: Array<{ productId: string; quantity: number; unitWeightKg: number }>;
}) {
  const client = await query(`SELECT id FROM clients WHERE id = $1 LIMIT 1`, [payload.clientId]);
  if (!client.rows[0]) throw new Error('Client not found');

  const warehouse = await query(`SELECT id FROM warehouses WHERE id = $1 LIMIT 1`, [payload.warehouseId]);
  if (!warehouse.rows[0]) throw new Error('Warehouse not found');

  const orderResult = await query<{ id: string }>(
    `INSERT INTO orders (order_number, client_id, warehouse_id, destination, priority, delivery_date, status, notes, created_by) VALUES ($1, $2, $3, $4, $5, $6, 'pending', $7, $8) RETURNING *`,
    [payload.orderNumber, payload.clientId, payload.warehouseId, payload.destination, payload.priority, payload.deliveryDate, payload.notes ?? null, payload.createdBy ?? null]
  );

  const orderId = orderResult.rows[0]?.id as string;

  for (const item of payload.items) {
    await query(`INSERT INTO order_items (order_id, product_id, quantity, unit_weight_kg) VALUES ($1, $2, $3, $4)`, [orderId, item.productId, item.quantity, item.unitWeightKg]);
  }

  return getOrderById(orderId);
}

export async function updateOrder(id: string, payload: Record<string, unknown>) {
  const fields = Object.entries(payload).filter(([, value]) => typeof value !== 'undefined');
  if (!fields.length) return null;

  const setClause = fields.map(([key], index) => `${key} = $${index + 1}`).join(', ');
  const values = fields.map(([, value]) => value);
  const result = await query(`UPDATE orders SET ${setClause}, updated_at = NOW() WHERE id = $${fields.length + 1} RETURNING *`, [...values, id]);
  return result.rows[0] ?? null;
}

export async function cancelOrder(id: string) {
  const result = await query(`UPDATE orders SET status = 'cancelled', cancelled_at = NOW(), updated_at = NOW() WHERE id = $1 RETURNING *`, [id]);
  return result.rows[0] ?? null;
}

export async function completeOrder(id: string) {
  const result = await query(`UPDATE orders SET status = 'completed', updated_at = NOW() WHERE id = $1 RETURNING *`, [id]);
  return result.rows[0] ?? null;
}