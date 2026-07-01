import { query } from './db.js';

export async function globalSearch(term: string) {
  const search = `%${term}%`;

  const [clients, orders, products, drivers, vehicles] = await Promise.all([
    query(`SELECT id, company_name AS label, city, status, 'client' AS type FROM clients WHERE deleted_at IS NULL AND (company_name ILIKE $1 OR contact_person ILIKE $1) LIMIT 8`, [search]),
    query(`SELECT id, order_number AS label, destination, status, 'order' AS type FROM orders WHERE order_number ILIKE $1 OR destination ILIKE $1 LIMIT 8`, [search]),
    query(`SELECT id, product_name AS label, sku, status, 'product' AS type FROM products WHERE product_name ILIKE $1 OR sku ILIKE $1 LIMIT 8`, [search]),
    query(`SELECT id, full_name AS label, license_number, status, 'driver' AS type FROM drivers WHERE full_name ILIKE $1 OR license_number ILIKE $1 LIMIT 8`, [search]),
    query(`SELECT id, plate_number AS label, vehicle_type, status, 'vehicle' AS type FROM vehicles WHERE plate_number ILIKE $1 OR model ILIKE $1 LIMIT 8`, [search])
  ]);

  return [...clients.rows, ...orders.rows, ...products.rows, ...drivers.rows, ...vehicles.rows];
}