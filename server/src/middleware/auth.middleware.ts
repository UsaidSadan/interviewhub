import { Request, Response, NextFunction } from "express";
import { jwtUtils } from "../utils/jwt";
import { ApiError } from "../utils/ApiError";
import { HttpStatus, Messages } from "../constants";
import { AuthenticatedRequest } from "../interfaces";

/**
 * Auth middleware — protects routes by verifying the access token.
 *
 * Extracts JWT from the HTTP-only cookie,
 * verifies it, and attaches the user payload to req.user.
 */
export const authenticate = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const token = req.cookies?.accessToken;

  if (!token) {
    return next(
      new ApiError(HttpStatus.UNAUTHORIZED, Messages.UNAUTHORIZED)
    );
  }

  try {
    const payload = jwtUtils.verifyAccessToken(token);

    // Attach user data to request
    (req as AuthenticatedRequest).user = {
      id: payload.id,
      email: payload.email,
      role: payload.role, // Extracted from JWT payload
    };

    next();
  } catch {
    next(new ApiError(HttpStatus.UNAUTHORIZED, Messages.INVALID_TOKEN));
  }
};

/**
 * Authorize middleware — restricts access to specific roles.
 * Must be used AFTER authenticate middleware.
 */
export const authorize = (...roles: string[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const user = (req as AuthenticatedRequest).user;

    if (!user) {
      return next(
        new ApiError(HttpStatus.UNAUTHORIZED, Messages.UNAUTHORIZED)
      );
    }

    if (!roles.includes(user.role)) {
      return next(
        new ApiError(
          HttpStatus.FORBIDDEN,
          "You do not have permission to perform this action"
        )
      );
    }

    next();
  };
};
