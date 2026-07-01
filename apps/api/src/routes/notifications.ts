import { Router } from 'express';
import { query } from '../services/db.js';
import { requireAuth } from '../middleware/auth.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const notificationsRouter = Router();

notificationsRouter.use(requireAuth);
notificationsRouter.get('/', async (request, response) => {
  void request;
  const result = await query(`SELECT id, type, title, body, is_read, created_at FROM notifications ORDER BY created_at DESC LIMIT 25`);
  return sendSuccess(response, 200, 'Notifications fetched successfully', result.rows);
});