import type { Request, Response } from 'express';
import { z } from 'zod';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { cancelOrder, completeOrder, createOrder, getOrderById, listOrders, updateOrder } from '../services/orderService.js';

const orderSchema = z.object({
  orderNumber: z.string().min(5),
  clientId: z.string().uuid(),
  warehouseId: z.string().uuid(),
  destination: z.string().min(3),
  priority: z.string().min(3),
  deliveryDate: z.string().min(8),
  notes: z.string().optional(),
  items: z.array(z.object({ productId: z.string().uuid(), quantity: z.number().int().positive(), unitWeightKg: z.number().positive() })).min(1)
});

export async function handleListOrders(request: Request, response: Response) {
  void request;
  const orders = await listOrders();
  return sendSuccess(response, 200, 'Orders fetched successfully', orders);
}

export async function handleGetOrder(request: Request, response: Response) {
  const id = z.string().uuid().parse(request.params.id);
  const order = await getOrderById(id);
  if (!order.order) return sendError(response, 404, 'Order not found');
  return sendSuccess(response, 200, 'Order fetched successfully', order);
}

export async function handleCreateOrder(request: Request, response: Response) {
  const payload = orderSchema.parse(request.body);
  const order = await createOrder({
    orderNumber: payload.orderNumber,
    clientId: payload.clientId,
    warehouseId: payload.warehouseId,
    destination: payload.destination,
    priority: payload.priority,
    deliveryDate: payload.deliveryDate,
    ...(payload.notes ? { notes: payload.notes } : {}),
    items: payload.items
  });
  return sendSuccess(response, 201, 'Order created successfully', order);
}

export async function handleUpdateOrder(request: Request, response: Response) {
  const id = z.string().uuid().parse(request.params.id);
  const payload = request.body as Record<string, unknown>;
  const order = await updateOrder(id, payload);
  if (!order) return sendError(response, 404, 'Order not found');
  return sendSuccess(response, 200, 'Order updated successfully', order);
}

export async function handleCancelOrder(request: Request, response: Response) {
  const id = z.string().uuid().parse(request.params.id);
  const order = await cancelOrder(id);
  if (!order) return sendError(response, 404, 'Order not found');
  return sendSuccess(response, 200, 'Order cancelled successfully', order);
}

export async function handleCompleteOrder(request: Request, response: Response) {
  const id = z.string().uuid().parse(request.params.id);
  const order = await completeOrder(id);
  if (!order) return sendError(response, 404, 'Order not found');
  return sendSuccess(response, 200, 'Order completed successfully', order);
}