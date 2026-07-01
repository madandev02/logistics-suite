import { query } from './db.js';

type SortOrder = 'asc' | 'desc';

type CrudConfig = {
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

type ListQuery = {
  page: number;
  pageSize: number;
  search?: string | undefined;
  status?: string | undefined;
  sortBy?: string | undefined;
  sortOrder: SortOrder;
};

function sanitizeSortBy(config: CrudConfig, sortBy?: string) {
  if (!sortBy) return config.defaultSortBy ?? 'created_at';
  return config.columns.includes(sortBy) ? sortBy : config.defaultSortBy ?? 'created_at';
}

export async function listRecords<T extends Record<string, unknown>>(config: CrudConfig, params: ListQuery) {
  const selectClause = config.selectClause ?? `*`;
  const whereParts: string[] = [];
  const values: unknown[] = [];

  if (config.whereClause) whereParts.push(config.whereClause);

  if (config.statusColumn && params.status) {
    values.push(params.status);
    whereParts.push(`${config.statusColumn} = $${values.length}`);
  }

  if (params.search && config.searchColumns?.length) {
    const searchTerm = `%${params.search}%`;
    const searchParts = config.searchColumns.map((column) => {
      values.push(searchTerm);
      return `${column} ILIKE $${values.length}`;
    });
    whereParts.push(`(${searchParts.join(' OR ')})`);
  }

  if (config.softDeleteColumn) {
    whereParts.push(`${config.softDeleteColumn} IS NULL`);
  }

  const sortBy = sanitizeSortBy(config, params.sortBy);
  const offset = (params.page - 1) * params.pageSize;
  const limitValueIndex = values.length + 1;
  const offsetValueIndex = values.length + 2;

  values.push(params.pageSize, offset);

  const baseQuery = `FROM ${config.table} ${config.joinClause ?? ''} ${whereParts.length ? `WHERE ${whereParts.join(' AND ')}` : ''}`;
  const listQuery = `SELECT ${selectClause} ${baseQuery} ORDER BY ${sortBy} ${params.sortOrder.toUpperCase()} LIMIT $${limitValueIndex} OFFSET $${offsetValueIndex}`;
  const countQuery = `SELECT COUNT(*)::int AS count ${baseQuery}`;

  const [itemsResult, countResult] = await Promise.all([query<T>(listQuery, values), query<{ count: number }>(countQuery, values.slice(0, -2))]);

  return {
    items: itemsResult.rows,
    total: countResult.rows[0]?.count ?? 0,
    page: params.page,
    pageSize: params.pageSize,
    totalPages: Math.max(1, Math.ceil((countResult.rows[0]?.count ?? 0) / params.pageSize))
  };
}

export async function getRecordById<T extends Record<string, unknown>>(config: CrudConfig, id: string, selectClause = '*') {
  const result = await query<T>(`SELECT ${selectClause} FROM ${config.table} WHERE id = $1 LIMIT 1`, [id]);
  return result.rows[0] ?? null;
}

export async function createRecord<T extends Record<string, unknown>>(config: CrudConfig, data: Record<string, unknown>) {
  const columns = Object.keys(data).filter((column) => config.columns.includes(column));
  const values = columns.map((column) => data[column]);
  const placeholders = columns.map((_, index) => `$${index + 1}`).join(', ');
  const returning = 'RETURNING *';
  const insertQuery = `INSERT INTO ${config.table} (${columns.join(', ')}) VALUES (${placeholders}) ${returning}`;
  const result = await query<T>(insertQuery, values);
  return result.rows[0] ?? null;
}

export async function updateRecord<T extends Record<string, unknown>>(config: CrudConfig, id: string, data: Record<string, unknown>) {
  const columns = Object.keys(data).filter((column) => config.columns.includes(column));
  const values = columns.map((column) => data[column]);
  const setClause = columns.map((column, index) => `${column} = $${index + 1}`).join(', ');
  const result = await query<T>(`UPDATE ${config.table} SET ${setClause}, updated_at = NOW() WHERE id = $${columns.length + 1} RETURNING *`, [...values, id]);
  return result.rows[0] ?? null;
}

export async function softDeleteRecord(config: CrudConfig, id: string) {
  if (!config.softDeleteColumn) {
    const result = await query(`DELETE FROM ${config.table} WHERE id = $1 RETURNING id`, [id]);
    return (result.rowCount ?? 0) > 0;
  }

  const result = await query(`UPDATE ${config.table} SET ${config.softDeleteColumn} = NOW() WHERE id = $1 RETURNING id`, [id]);
  return (result.rowCount ?? 0) > 0;
}