import { query } from './db.js';

export async function getDashboardSummary() {
  const [deliveriesResult, ordersResult, driversResult, vehiclesResult, stockResult, recentActivityResult, lowStockResult, clientsResult] = await Promise.all([
    query<{ value: number }>(`SELECT COUNT(*)::int AS value FROM deliveries WHERE status = 'pending'`),
    query<{ value: number }>(`SELECT COUNT(*)::int AS value FROM orders WHERE status IN ('pending', 'in_progress')`),
    query<{ value: number }>(`SELECT COUNT(*)::int AS value FROM drivers WHERE status = 'available'`),
    query<{ value: number }>(`SELECT COUNT(*)::int AS value FROM vehicles WHERE status = 'available'`),
    query<{ value: number }>(`SELECT COUNT(*)::int AS value FROM products WHERE current_stock <= minimum_stock`),
    query(`SELECT id, entity_type, action, summary, created_at FROM activity_log ORDER BY created_at DESC LIMIT 5`),
    query(`SELECT id, sku, product_name, current_stock, minimum_stock FROM products WHERE current_stock <= minimum_stock ORDER BY current_stock ASC LIMIT 5`),
    query(`SELECT id, company_name, contact_person, status FROM clients WHERE deleted_at IS NULL ORDER BY created_at DESC LIMIT 5`)
  ]);

  const warehouseResult = await query<{ warehouse_name: string; current_occupancy: number; capacity: number }>(`SELECT warehouse_name, current_occupancy, capacity FROM warehouses ORDER BY created_at DESC LIMIT 5`);
  const upcomingDeliveriesResult = await query(`
    SELECT d.id, o.order_number, c.company_name, d.status, o.delivery_date, del.delivery_notes
    FROM deliveries del
    JOIN orders o ON o.id = del.order_id
    JOIN clients c ON c.id = o.client_id
    JOIN drivers d ON d.id = del.driver_id
    ORDER BY o.delivery_date ASC
    LIMIT 5
  `);
  const orderStatusResult = await query(`SELECT status, COUNT(*)::int AS value FROM orders GROUP BY status ORDER BY value DESC`);
  const deliveryStatusResult = await query(`SELECT status, COUNT(*)::int AS value FROM deliveries GROUP BY status ORDER BY value DESC`);
  const weeklyOrdersResult = await query(`
    SELECT TO_CHAR(date_trunc('day', created_at), 'Dy') AS label, COUNT(*)::int AS value
    FROM orders
    WHERE created_at >= NOW() - INTERVAL '7 days'
    GROUP BY 1
    ORDER BY MIN(created_at)
  `);

  return {
    todaysDeliveries: deliveriesResult.rows[0]?.value ?? 0,
    pendingOrders: ordersResult.rows[0]?.value ?? 0,
    completedDeliveries: await countRows(`SELECT COUNT(*)::int AS value FROM deliveries WHERE status = 'delivered'`),
    activeDrivers: driversResult.rows[0]?.value ?? 0,
    vehiclesAvailable: vehiclesResult.rows[0]?.value ?? 0,
    lowStockProducts: stockResult.rows[0]?.value ?? 0,
    ordersThisWeek: weeklyOrdersResult.rows,
    warehouseCapacity: warehouseResult.rows.map((warehouse: { warehouse_name: string; current_occupancy: number; capacity: number }) => ({
      label: warehouse.warehouse_name,
      occupancy: warehouse.current_occupancy,
      capacity: warehouse.capacity
    })),
    recentActivity: recentActivityResult.rows,
    lowStockItems: lowStockResult.rows,
    recentClients: clientsResult.rows,
    upcomingDeliveries: upcomingDeliveriesResult.rows,
    ordersByStatus: orderStatusResult.rows,
    deliveryStatus: deliveryStatusResult.rows
  };
}

async function countRows(queryText: string) {
  const result = await query<{ value: number }>(queryText);
  return result.rows[0]?.value ?? 0;
}

export async function getDashboardActivity() {
  const result = await query(`SELECT id, entity_type, action, summary, created_at FROM activity_log ORDER BY created_at DESC LIMIT 20`);
  return result.rows;
}