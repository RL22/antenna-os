/**
 * Error handling utilities for kb-keeper service
 */

export class KbKeeperError extends Error {
  constructor(
    message: string,
    public code: string,
    public details?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'KbKeeperError';
  }
}

export class ConfigurationError extends KbKeeperError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(message, 'CONFIGURATION_ERROR', details);
    this.name = 'ConfigurationError';
  }
}

export class DatabaseError extends KbKeeperError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(message, 'DATABASE_ERROR', details);
    this.name = 'DatabaseError';
  }
}

export class FileSystemError extends KbKeeperError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(message, 'FILESYSTEM_ERROR', details);
    this.name = 'FileSystemError';
  }
}

export class ServiceError extends KbKeeperError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(message, 'SERVICE_ERROR', details);
    this.name = 'ServiceError';
  }
}

export type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E };

export function createResult<T>(data: T): Result<T> {
  return { success: true, data };
}

export function createError<E extends Error>(error: E): Result<never, E> {
  return { success: false, error };
}