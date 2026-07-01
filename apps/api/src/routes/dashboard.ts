import { Router } from 'express';
import { handleDashboardActivity, handleDashboardSummary } from '../controllers/dashboardController.js';
import { requireAuth } from '../middleware/auth.js';

export const dashboardRouter = Router();

dashboardRouter.get('/summary', requireAuth, handleDashboardSummary);
dashboardRouter.get('/activity', requireAuth, handleDashboardActivity);