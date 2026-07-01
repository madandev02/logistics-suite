import { Router } from 'express';
import { buildResourceController } from '../controllers/resourceController.js';
import { requireAuth } from '../middleware/auth.js';

const controller = buildResourceController({
  table: 'clients',
  columns: ['company_name', 'contact_person', 'phone', 'email', 'address', 'city', 'country', 'status', 'notes', 'deleted_at'],
  searchColumns: ['company_name', 'contact_person', 'email', 'city', 'country'],
  statusColumn: 'status',
  softDeleteColumn: 'deleted_at',
  defaultSortBy: 'created_at'
});

export const clientsRouter = Router();

clientsRouter.use(requireAuth);
clientsRouter.get('/', controller.list);
clientsRouter.get('/:id', controller.getById);
clientsRouter.post('/', controller.create);
clientsRouter.put('/:id', controller.update);
clientsRouter.delete('/:id', controller.remove);