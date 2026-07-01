import type { Request, Response } from 'express';
import { sendSuccess } from '../utils/apiResponse.js';
import { getDashboardActivity, getDashboardSummary } from '../services/dashboardService.js';

export async function handleDashboardSummary(request: Request, response: Response) {
  void request;
  const summary = await getDashboardSummary();
  return sendSuccess(response, 200, 'Dashboard summary fetched successfully', summary);
}

export async function handleDashboardActivity(request: Request, response: Response) {
  void request;
  const activity = await getDashboardActivity();
  return sendSuccess(response, 200, 'Dashboard activity fetched successfully', activity);
}