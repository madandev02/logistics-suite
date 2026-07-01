import { Router } from 'express';
import { buildResourceController } from '../controllers/resourceController.js';
import { requireAuth } from '../middleware/auth.js';

const controller = buildResourceController({
  table: 'drivers',
  columns: ['photo_url', 'full_name', 'license_number', 'phone', 'email', 'status', 'availability', 'performance_score', 'assigned_deliveries'],
  searchColumns: ['full_name', 'license_number', 'phone', 'email'],
  statusColumn: 'status',
  defaultSortBy: 'created_at'
});

export const driversRouter = Router();

driversRouter.use(requireAuth);
driversRouter.get('/', controller.list);
driversRouter.get('/:id', controller.getById);
driversRouter.post('/', controller.create);
driversRouter.put('/:id', controller.update);
driversRouter.delete('/:id', controller.remove);