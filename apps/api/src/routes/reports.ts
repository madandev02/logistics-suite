import { Router } from 'express';
import { sendSuccess } from '../utils/apiResponse.js';
import { getReportsOverview } from '../services/reportService.js';
import { requireAuth } from '../middleware/auth.js';

export const reportsRouter = Router();

reportsRouter.use(requireAuth);
reportsRouter.get('/overview', async (request, response) => {
  void request;
  const overview = await getReportsOverview();
  return sendSuccess(response, 200, 'Reports overview fetched successfully', overview);
});