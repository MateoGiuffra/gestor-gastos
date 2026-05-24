import { RESPONSE_STATUS } from "../../constants/auth";

/**
 * Base class for all application exceptions.
 * Ensures a consistent structure for error responses.
 */
export class AppException extends Error {
  public readonly errorCode: string;
  public readonly statusCode: number;
  public readonly timestamp: string;
  public readonly errors: any[];
  public readonly isOperational: boolean;

  constructor(
    message: string,
    statusCode: number,
    errorCode: string,
    errors: any[] = [],
    isOperational = true
  ) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.timestamp = new Date().toISOString();
    this.errors = errors;
    this.isOperational = isOperational;

    // Maintain proper stack trace for where our error was thrown (only available on V8)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    Object.setPrototypeOf(this, new.target.prototype);
  }

  /**
   * Formats the exception for API response.
   */
  public toJSON() {
    return {
      status: RESPONSE_STATUS.ERROR,
      errorCode: this.errorCode,
      message: this.message,
      timestamp: this.timestamp,
      errors: this.errors.length > 0 ? this.errors : undefined,
    };
  }
}
