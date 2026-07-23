/**
 * Tier 1: Base Application Error Class.
 * Base class for all structured application errors in OmniCalc Studio.
 */
export class AppError extends Error {
  public readonly code: string;
  public readonly timestamp: string;
  public readonly isOperational: boolean;

  constructor(message: string, code = 'APP_ERROR', isOperational = true) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.timestamp = new Date().toISOString();
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Tier 2A: Global System Error.
 * Catastrophic errors caught by global <ErrorBoundary> wrappers.
 */
export class GlobalError extends AppError {
  constructor(message: string, code = 'GLOBAL_CRASH') {
    super(message, code, false);
    this.name = 'GlobalError';
  }
}

/**
 * Tier 2B: Network & API Error.
 * Server communication errors handled by TanStack Query and global toast notifications.
 */
export class ApiError extends AppError {
  public readonly statusCode: number;

  constructor(message: string, statusCode = 500, code = 'API_FETCH_FAILED') {
    super(message, code, true);
    this.name = 'ApiError';
    this.statusCode = statusCode;
  }
}

/**
 * Tier 3A: Local Feature Error.
 * Domain validation & user input errors contained locally inside component state.
 */
export class LocalError extends AppError {
  constructor(message: string, code = 'LOCAL_VALIDATION_ERROR') {
    super(message, code, true);
    this.name = 'LocalError';
  }
}

/**
 * Tier 3B: Mathematical Validation Error (Extends LocalError).
 * Specific math domain errors ("Cannot divide by zero", "Syntax Error") rendered safely on display.
 */
export class ValidationError extends LocalError {
  constructor(message: string) {
    super(message, 'MATH_VALIDATION_ERROR');
    this.name = 'ValidationError';
  }
}

// Type Guards for structured error detection
export const isAppError = (err: unknown): err is AppError => err instanceof AppError;
export const isLocalError = (err: unknown): err is LocalError => err instanceof LocalError;
export const isApiError = (err: unknown): err is ApiError => err instanceof ApiError;
export const isGlobalError = (err: unknown): err is GlobalError => err instanceof GlobalError;
