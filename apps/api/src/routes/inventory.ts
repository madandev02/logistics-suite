import { Router } from 'express';
import { query } from '../services/db.js';
import { requireAuth } from '../middleware/auth.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const inventoryRouter = Router();

inventoryRouter.use(requireAuth);
inventoryRouter.get('/movements', async (request, response) => {
  void request;
  const result = await query(
    `
    SELECT
      im.id,
      im.movement_type,
      im.quantity,
      im.reference,
      im.notes,
      im.occurred_at,
      p.product_name,
      p.sku,
      w.warehouse_name
    FROM inventory_movements im
    JOIN products p ON p.id = im.product_id
    JOIN warehouses w ON w.id = im.warehouse_id
    ORDER BY im.occurred_at DESC
    LIMIT 50
    `
  );
  return sendSuccess(response, 200, 'Inventory movements fetched successfully', result.rows);
});

inventoryRouter.get('/alerts', async (request, response) => {
  void request;
  const result = await query(`SELECT id, sku, product_name, current_stock, minimum_stock FROM products WHERE current_stock <= minimum_stock ORDER BY current_stock ASC`);
  return sendSuccess(response, 200, 'Low stock alerts fetched successfully', result.rows);
});