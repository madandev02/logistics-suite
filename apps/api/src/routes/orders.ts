import { Router } from 'express';
import { handleCancelOrder, handleCompleteOrder, handleCreateOrder, handleGetOrder, handleListOrders, handleUpdateOrder } from '../controllers/orderController.js';
import { requireAuth } from '../middleware/auth.js';

export const ordersRouter = Router();

ordersRouter.use(requireAuth);
ordersRouter.get('/', handleListOrders);
ordersRouter.get('/:id', handleGetOrder);
ordersRouter.post('/', handleCreateOrder);
ordersRouter.put('/:id', handleUpdateOrder);
ordersRouter.post('/:id/cancel', handleCancelOrder);
ordersRouter.post('/:id/complete', handleCompleteOrder);