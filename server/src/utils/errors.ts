import { Response } from 'express';
import { ApiError } from '../types/index.js';

/**
 * Centralized error handler utility
 * Logs errors appropriately and sends consistent error responses
 */
export class AppError extends Error {
  statusCode: number;
  isOperational: boolean;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Send error response with consistent format
 */
export const sendError = (
  res: Response,
  error: unknown,
  defaultMessage: string = 'An error occurred',
  defaultStatusCode: number = 500
): void => {
  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      message: error.message,
    });
    return;
  }

  // Log unexpected errors
  console.error('Unexpected error:', error);

  // Send generic error response
  res.status(defaultStatusCode).json({
    message: defaultMessage,
    ...(process.env.NODE_ENV === 'development' && { error: String(error) }),
  } as ApiError);
};

/**
 * Async handler wrapper to catch errors in async route handlers
 */
export const asyncHandler = (
  fn: Function
) => {
  return (req: any, res: any, next: any) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
