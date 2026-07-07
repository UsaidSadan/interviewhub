import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";
import { logger } from "../utils/logger";
import { env } from "../config/env";
import { HttpStatus } from "../constants/httpStatus";

/**
 * Global error handler middleware.
 * Must be registered LAST in the middleware chain.
 *
 * Distinguishes between:
 * - Operational errors (ApiError): Expected errors, send details to client
 * - Programming errors: Unexpected errors, log and send generic message
 */
export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  // Handle our custom ApiError
  if (err instanceof ApiError) {
    logger.warn("Operational error", {
      statusCode: err.statusCode,
      message: err.message,
    });

    res.status(err.statusCode).json({
      success: false,
      statusCode: err.statusCode,
      message: err.message,
      errors: err.errors.length > 0 ? err.errors : undefined,
      ...(env.NODE_ENV === "development" && { stack: err.stack }),
    });
    return;
  }

  // Handle Mongoose validation errors
  if (err.name === "ValidationError") {
    res.status(HttpStatus.BAD_REQUEST).json({
      success: false,
      statusCode: HttpStatus.BAD_REQUEST,
      message: "Validation failed",
      errors: err.message,
    });
    return;
  }

  // Handle Mongoose duplicate key error
  if (err.name === "MongoServerError" && (err as any).code === 11000) {
    res.status(HttpStatus.CONFLICT).json({
      success: false,
      statusCode: HttpStatus.CONFLICT,
      message: "Duplicate entry. This resource already exists.",
    });
    return;
  }

  // Handle JWT errors
  if (err.name === "JsonWebTokenError") {
    res.status(HttpStatus.UNAUTHORIZED).json({
      success: false,
      statusCode: HttpStatus.UNAUTHORIZED,
      message: "Invalid token.",
    });
    return;
  }

  if (err.name === "TokenExpiredError") {
    res.status(HttpStatus.UNAUTHORIZED).json({
      success: false,
      statusCode: HttpStatus.UNAUTHORIZED,
      message: "Token has expired.",
    });
    return;
  }

  // Unexpected errors — log full details, send generic response
  if (env.NODE_ENV === "development") {
    logger.error(err.stack || err.message);
  } else {
    logger.error(err.message);
  }

  res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
    success: false,
    statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
    message: "An unexpected error occurred. Please try again later.",
    ...(env.NODE_ENV === "development" && {
      error: err.message,
      stack: err.stack,
    }),
  });
};
