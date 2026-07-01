import { Router } from 'express';
import { handleAssignDelivery, handleListDeliveries, handleUpdateDeliveryStatus } from '../controllers/deliveryController.js';
import { requireAuth } from '../middleware/auth.js';

export const deliveriesRouter = Router();

deliveriesRouter.use(requireAuth);
deliveriesRouter.get('/', handleListDeliveries);
deliveriesRouter.patch('/:id/status', handleUpdateDeliveryStatus);
deliveriesRouter.patch('/:id/assign', handleAssignDelivery);