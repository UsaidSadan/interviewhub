import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "../config/env";

/**
 * JWT token payload shape.
 */
export interface TokenPayload {
  id: string;
  email: string;
  role: "user" | "admin";
}

/**
 * Reusable JWT utility.
 * All token generation and verification goes through here —
 * no direct jwt calls anywhere else in the codebase.
 */
export const jwtUtils = {
  /**
   * Generate a short-lived access token (default 15m).
   */
  generateAccessToken(payload: TokenPayload): string {
    return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
      expiresIn: env.JWT_ACCESS_EXPIRY,
    } as jwt.SignOptions);
  },

  /**
   * Generate a long-lived refresh token (default 7d).
   */
  generateRefreshToken(payload: TokenPayload): string {
    return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
      expiresIn: env.JWT_REFRESH_EXPIRY,
    } as jwt.SignOptions);
  },

  /**
   * Verify and decode an access token.
   * Throws on invalid/expired tokens — caller should handle errors.
   */
  verifyAccessToken(token: string): TokenPayload {
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtPayload &
      TokenPayload;
    return { id: decoded.id, email: decoded.email, role: decoded.role };
  },

  /**
   * Verify and decode a refresh token.
   * Throws on invalid/expired tokens — caller should handle errors.
   */
  verifyRefreshToken(token: string): TokenPayload {
    const decoded = jwt.verify(token, env.JWT_REFRESH_SECRET) as JwtPayload &
      TokenPayload;
    return { id: decoded.id, email: decoded.email, role: decoded.role };
  },

  /**
   * Generate both tokens at once (common pattern at login/refresh).
   */
  generateTokenPair(payload: TokenPayload): {
    accessToken: string;
    refreshToken: string;
  } {
    return {
      accessToken: this.generateAccessToken(payload),
      refreshToken: this.generateRefreshToken(payload),
    };
  },
};
