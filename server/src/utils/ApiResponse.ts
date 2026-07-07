import { HttpStatusCode } from "../constants/httpStatus";

/**
 * Standardized API success response.
 * Ensures all responses have a consistent shape.
 */
export class ApiResponse<T = unknown> {
  public readonly success: boolean;
  public readonly statusCode: HttpStatusCode;
  public readonly message: string;
  public readonly data: T;

  constructor(statusCode: HttpStatusCode, message: string, data: T) {
    this.success = statusCode < 400;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
  }

  /**
   * Convenience factory for common response types.
   */
  static ok<T>(message: string, data: T) {
    return new ApiResponse(200, message, data);
  }

  static created<T>(message: string, data: T) {
    return new ApiResponse(201, message, data);
  }

  static noContent(message: string) {
    return new ApiResponse(204, message, null);
  }
}
