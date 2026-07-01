import { query } from './db.js';

export async function getReportsOverview() {
  const [ordersPerMonth, deliveriesCompleted, pendingDeliveries, topClients, inventoryValue, lowStockProducts, fleetUtilization, warehouseOccupancy, driverPerformance] = await Promise.all([
    query(`SELECT TO_CHAR(date_trunc('month', created_at), 'Mon YYYY') AS label, COUNT(*)::int AS value FROM orders GROUP BY 1 ORDER BY MIN(created_at)`),
    query(`SELECT TO_CHAR(date_trunc('month', created_at), 'Mon YYYY') AS label, COUNT(*)::int AS value FROM deliveries WHERE status = 'delivered' GROUP BY 1 ORDER BY MIN(created_at)`),
    query(`SELECT TO_CHAR(date_trunc('month', created_at), 'Mon YYYY') AS label, COUNT(*)::int AS value FROM deliveries WHERE status IN ('pending', 'delayed') GROUP BY 1 ORDER BY MIN(created_at)`),
    query(`SELECT c.company_name AS label, COUNT(o.id)::int AS value FROM clients c LEFT JOIN orders o ON o.client_id = c.id GROUP BY c.company_name ORDER BY value DESC LIMIT 5`),
    query<{ value: number }>(`SELECT SUM(current_stock * 25)::numeric(12,2) AS value FROM products`),
    query(`SELECT sku AS label, current_stock AS value FROM products WHERE current_stock <= minimum_stock ORDER BY current_stock ASC LIMIT 10`),
    query(`SELECT vehicle_type AS label, COUNT(*)::int AS value FROM vehicles GROUP BY vehicle_type ORDER BY value DESC`),
    query(`SELECT warehouse_name AS label, ROUND((current_occupancy::numeric / NULLIF(capacity, 0)) * 100, 1) AS value FROM warehouses ORDER BY value DESC`),
    query(`SELECT full_name AS label, performance_score AS value FROM drivers ORDER BY performance_score DESC LIMIT 10`)
  ]);

  return {
    ordersPerMonth: ordersPerMonth.rows,
    deliveriesCompleted: deliveriesCompleted.rows,
    pendingDeliveries: pendingDeliveries.rows,
    topClients: topClients.rows,
    inventoryValue: inventoryValue.rows[0]?.value ?? 0,
    lowStockProducts: lowStockProducts.rows,
    fleetUtilization: fleetUtilization.rows,
    warehouseOccupancy: warehouseOccupancy.rows,
    driverPerformance: driverPerformance.rows,
    monthlyOperationsSummary: {
      totalOrders: await count(`SELECT COUNT(*)::int AS value FROM orders`),
      totalDeliveries: await count(`SELECT COUNT(*)::int AS value FROM deliveries`),
      totalClients: await count(`SELECT COUNT(*)::int AS value FROM clients WHERE deleted_at IS NULL`),
      totalProducts: await count(`SELECT COUNT(*)::int AS value FROM products`)
    }
  };
}

async function count(sql: string) {
  const result = await query<{ value: number }>(sql);
  return result.rows[0]?.value ?? 0;
}