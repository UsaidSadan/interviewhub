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
      role: "user", // Will be enriched when RBAC is added
    };

    next();
  } catch {
    next(new ApiError(HttpStatus.UNAUTHORIZED, Messages.INVALID_TOKEN));
  }
};
