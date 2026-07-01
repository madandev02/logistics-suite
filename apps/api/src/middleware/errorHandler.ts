import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { sendError } from '../utils/apiResponse.js';

export function notFoundHandler(request: Request, response: Response) {
  return sendError(response, 404, `Route not found: ${request.method} ${request.originalUrl}`);
}

export function errorHandler(error: unknown, request: Request, response: Response, next: NextFunction) {
  void request;
  void next;

  if (error instanceof ZodError) {
    return sendError(response, 400, 'Validation failed', { issues: error.flatten() });
  }

  if (error instanceof Error) {
    return sendError(response, 500, error.message);
  }

  return sendError(response, 500, 'Unexpected server error');
}