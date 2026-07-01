import { query } from './db.js';

export async function listDeliveries() {
  const result = await query(
    `
    SELECT
      del.id,
      del.status,
      del.departure_time,
      del.arrival_time,
      del.delivery_notes,
      o.order_number,
      o.destination,
      o.delivery_date,
      c.company_name AS client_name,
      d.full_name AS driver_name,
      v.plate_number,
      v.vehicle_type
    FROM deliveries del
    JOIN orders o ON o.id = del.order_id
    JOIN clients c ON c.id = o.client_id
    LEFT JOIN drivers d ON d.id = del.driver_id
    LEFT JOIN vehicles v ON v.id = del.vehicle_id
    ORDER BY del.created_at DESC
    `
  );

  return result.rows;
}

export async function updateDeliveryStatus(id: string, status: string, notes?: string) {
  const result = await query(
    `UPDATE deliveries SET status = $1, delivery_notes = COALESCE($2, delivery_notes), updated_at = NOW() WHERE id = $3 RETURNING *`,
    [status, notes ?? null, id]
  );
  return result.rows[0] ?? null;
}

export async function assignDelivery(id: string, driverId?: string, vehicleId?: string) {
  const result = await query(
    `UPDATE deliveries SET driver_id = COALESCE($1, driver_id), vehicle_id = COALESCE($2, vehicle_id), updated_at = NOW() WHERE id = $3 RETURNING *`,
    [driverId ?? null, vehicleId ?? null, id]
  );
  return result.rows[0] ?? null;
}