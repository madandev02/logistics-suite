import type { Request, Response } from 'express';
import { z } from 'zod';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { createRecord, getRecordById, listRecords, softDeleteRecord, updateRecord } from '../services/crudService.js';

type ResourceConfig = {
  table: string;
  columns: string[];
  searchColumns?: string[];
  statusColumn?: string;
  softDeleteColumn?: string;
  defaultSortBy?: string;
  selectClause?: string;
  joinClause?: string;
  whereClause?: string;
};

const listSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(10),
  search: z.string().optional(),
  status: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc')
});

export function buildResourceController(config: ResourceConfig) {
  return {
    async list(request: Request, response: Response) {
      const params = listSchema.parse(request.query);
      const result = await listRecords(config, {
        page: params.page,
        pageSize: params.pageSize,
        sortOrder: params.sortOrder,
        ...(params.search ? { search: params.search } : {}),
        ...(params.status ? { status: params.status } : {}),
        ...(params.sortBy ? { sortBy: params.sortBy } : {})
      });
      return sendSuccess(response, 200, 'Resources fetched successfully', result.items, {
        page: result.page,
        pageSize: result.pageSize,
        total: result.total,
        totalPages: result.totalPages
      });
    },
    async getById(request: Request, response: Response) {
      const id = z.string().uuid().parse(request.params.id);
      const record = await getRecordById(config, id, config.selectClause ?? '*');
      if (!record) return sendError(response, 404, 'Resource not found');
      return sendSuccess(response, 200, 'Resource fetched successfully', record);
    },
    async create(request: Request, response: Response) {
      const record = await createRecord(config, request.body as Record<string, unknown>);
      return sendSuccess(response, 201, 'Resource created successfully', record);
    },
    async update(request: Request, response: Response) {
      const id = z.string().uuid().parse(request.params.id);
      const record = await updateRecord(config, id, request.body as Record<string, unknown>);
      if (!record) return sendError(response, 404, 'Resource not found');
      return sendSuccess(response, 200, 'Resource updated successfully', record);
    },
    async remove(request: Request, response: Response) {
      const id = z.string().uuid().parse(request.params.id);
      const removed = await softDeleteRecord(config, id);
      if (!removed) return sendError(response, 404, 'Resource not found');
      return sendSuccess(response, 200, 'Resource deleted successfully');
    }
  };
}