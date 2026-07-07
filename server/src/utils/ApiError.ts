import { HttpStatusCode } from "../constants/httpStatus";

/**
 * Custom API error class.
 * Carries an HTTP status code and optional error details for structured responses.
 */
export class ApiError extends Error {
  public readonly statusCode: HttpStatusCode;
  public readonly isOperational: boolean;
  public readonly errors: Record<string, string>[];

  constructor(
    statusCode: HttpStatusCode,
    message: string,
    errors: Record<string, string>[] = [],
    isOperational = true,
    stack = ""
  ) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.errors = errors;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }

  /**
   * Factory methods for common error types.
   */
  static badRequest(message: string, errors: Record<string, string>[] = []) {
    return new ApiError(400, message, errors);
  }

  static unauthorized(message: string) {
    return new ApiError(401, message);
  }

  static forbidden(message: string) {
    return new ApiError(403, message);
  }

  static notFound(message: string) {
    return new ApiError(404, message);
  }

  static conflict(message: string) {
    return new ApiError(409, message);
  }

  static internal(message: string) {
    return new ApiError(500, message, [], false);
  }
}
