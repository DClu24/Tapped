/**
 * Client-side error handling utilities
 */

export interface ApiErrorResponse {
  message: string;
  error?: string;
}

/**
 * Extract error message from API error response
 */
export const getErrorMessage = (error: unknown): string => {
  if (error && typeof error === 'object' && 'response' in error) {
    const axiosError = error as { response?: { data?: ApiErrorResponse } };
    return axiosError.response?.data?.message || 'An error occurred';
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'An unexpected error occurred';
};

/**
 * Show user-friendly error alert
 */
export const showError = (error: unknown, defaultMessage?: string): void => {
  const message = defaultMessage || getErrorMessage(error);
  alert(message);
};

/**
 * Log error for debugging (only in development)
 */
export const logError = (context: string, error: unknown): void => {
  if (process.env.NODE_ENV === 'development') {
    console.error(`[${context}]`, error);
  }
};
