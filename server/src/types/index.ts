// Shared type definitions for the API

export interface ApiError {
  message: string;
  error?: any;
}

export interface ApiSuccess<T = any> {
  data: T;
  message?: string;
}

// JWT Payload
export interface JwtPayload {
  id: string;
  username: string;
  role: string;
}

// Query parameters
export interface PaginationQuery {
  page?: number;
  limit?: number;
}

export interface DateRangeQuery {
  startDate?: string;
  endDate?: string;
}
