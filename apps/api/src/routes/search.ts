import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../middleware/auth.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { globalSearch } from '../services/searchService.js';

export const searchRouter = Router();

searchRouter.use(requireAuth);
searchRouter.get('/', async (request, response) => {
  const querySchema = z.object({ q: z.string().min(2) });
  const result = querySchema.safeParse(request.query);

  if (!result.success) {
    return sendError(response, 400, 'Search term is required');
  }

  const data = await globalSearch(result.data.q);
  return sendSuccess(response, 200, 'Search completed successfully', data);
});