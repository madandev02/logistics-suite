export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data?: T;
  meta?: Record<string, unknown>;
};

export type AuthUser = {
  id: string;
  email: string;
  fullName: string;
  role: string;
};

export type ResourcePageResult<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};