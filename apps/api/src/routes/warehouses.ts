import { Router } from 'express';
import { buildResourceController } from '../controllers/resourceController.js';
import { requireAuth } from '../middleware/auth.js';

const controller = buildResourceController({
  table: 'warehouses',
  columns: ['warehouse_name', 'location', 'capacity', 'manager', 'current_occupancy', 'products_stored'],
  searchColumns: ['warehouse_name', 'location', 'manager'],
  defaultSortBy: 'created_at'
});

export const warehousesRouter = Router();

warehousesRouter.use(requireAuth);
warehousesRouter.get('/', controller.list);
warehousesRouter.get('/:id', controller.getById);
warehousesRouter.post('/', controller.create);
warehousesRouter.put('/:id', controller.update);
warehousesRouter.delete('/:id', controller.remove);