import { Router } from 'express';
import { buildResourceController } from '../controllers/resourceController.js';
import { requireAuth } from '../middleware/auth.js';

const controller = buildResourceController({
  table: 'products',
  columns: ['sku', 'barcode', 'product_name', 'category_id', 'weight_kg', 'dimensions', 'description', 'current_stock', 'minimum_stock', 'status'],
  searchColumns: ['sku', 'barcode', 'product_name', 'dimensions', 'description'],
  statusColumn: 'status',
  defaultSortBy: 'created_at'
});

export const productsRouter = Router();

productsRouter.use(requireAuth);
productsRouter.get('/', controller.list);
productsRouter.get('/:id', controller.getById);
productsRouter.post('/', controller.create);
productsRouter.put('/:id', controller.update);
productsRouter.delete('/:id', controller.remove);