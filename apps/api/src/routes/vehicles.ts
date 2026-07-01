import { Router } from 'express';
import { buildResourceController } from '../controllers/resourceController.js';
import { requireAuth } from '../middleware/auth.js';

const controller = buildResourceController({
  table: 'vehicles',
  columns: ['vehicle_type', 'plate_number', 'brand', 'model', 'capacity_kg', 'fuel_type', 'status', 'maintenance_date', 'assigned_driver_id'],
  searchColumns: ['vehicle_type', 'plate_number', 'brand', 'model', 'fuel_type'],
  statusColumn: 'status',
  defaultSortBy: 'created_at'
});

export const vehiclesRouter = Router();

vehiclesRouter.use(requireAuth);
vehiclesRouter.get('/', controller.list);
vehiclesRouter.get('/:id', controller.getById);
vehiclesRouter.post('/', controller.create);
vehiclesRouter.put('/:id', controller.update);
vehiclesRouter.delete('/:id', controller.remove);