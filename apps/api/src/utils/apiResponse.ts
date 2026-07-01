import type { Response } from 'express';

type ApiResponsePayload<T> = {
  success: boolean;
  message: string;
  data?: T;
  meta?: Record<string, unknown>;
};

export function sendSuccess<T>(response: Response, statusCode: number, message: string, data?: T, meta?: Record<string, unknown>) {
  const payload: ApiResponsePayload<T> = { success: true, message };

  if (typeof data !== 'undefined') payload.data = data;
  if (meta) payload.meta = meta;

  return response.status(statusCode).json(payload);
}

export function sendError(response: Response, statusCode: number, message: string, meta?: Record<string, unknown>) {
  return response.status(statusCode).json({ success: false, message, ...(meta ? { meta } : {}) });
}