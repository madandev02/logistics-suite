import type { Request, Response } from 'express';
import { z } from 'zod';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { assignDelivery, listDeliveries, updateDeliveryStatus } from '../services/deliveryService.js';

const updateStatusSchema = z.object({ status: z.string().min(3), notes: z.string().optional() });
const assignSchema = z.object({ driverId: z.string().uuid().optional(), vehicleId: z.string().uuid().optional() });

export async function handleListDeliveries(request: Request, response: Response) {
  void request;
  const deliveries = await listDeliveries();
  return sendSuccess(response, 200, 'Deliveries fetched successfully', deliveries);
}

export async function handleUpdateDeliveryStatus(request: Request, response: Response) {
  const id = z.string().uuid().parse(request.params.id);
  const payload = updateStatusSchema.parse(request.body);
  const delivery = await updateDeliveryStatus(id, payload.status, payload.notes);
  if (!delivery) return sendError(response, 404, 'Delivery not found');
  return sendSuccess(response, 200, 'Delivery status updated successfully', delivery);
}

export async function handleAssignDelivery(request: Request, response: Response) {
  const id = z.string().uuid().parse(request.params.id);
  const payload = assignSchema.parse(request.body);
  const delivery = await assignDelivery(id, payload.driverId, payload.vehicleId);
  if (!delivery) return sendError(response, 404, 'Delivery not found');
  return sendSuccess(response, 200, 'Delivery assignment updated successfully', delivery);
}