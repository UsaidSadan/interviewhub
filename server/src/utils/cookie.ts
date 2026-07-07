import { CookieOptions, Response } from "express";
import { env } from "../config/env";

const isProduction = env.NODE_ENV === "production";

/**
 * Cookie configuration for auth tokens.
 * HTTP-only cookies prevent XSS access to tokens.
 * Secure flag ensures HTTPS-only in production.
 * SameSite "lax" allows top-level navigations while blocking CSRF.
 */
const baseCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
};

/**
 * Reusable cookie utility.
 * Controllers call these instead of duplicating cookie configs.
 */
export const cookieUtils = {
  /**
   * Set the access token cookie (15 minutes).
   */
  setAccessToken(res: Response, token: string): void {
    res.cookie("accessToken", token, {
      ...baseCookieOptions,
      maxAge: 15 * 60 * 1000, // 15 minutes
    });
  },

  /**
   * Set the refresh token cookie (7 days).
   */
  setRefreshToken(res: Response, token: string): void {
    res.cookie("refreshToken", token, {
      ...baseCookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
  },

  /**
   * Set both auth cookies at once.
   */
  setAuthCookies(
    res: Response,
    tokens: { accessToken: string; refreshToken: string }
  ): void {
    this.setAccessToken(res, tokens.accessToken);
    this.setRefreshToken(res, tokens.refreshToken);
  },

  /**
   * Clear all auth cookies (used on logout).
   */
  clearAuthCookies(res: Response): void {
    res.clearCookie("accessToken", baseCookieOptions);
    res.clearCookie("refreshToken", baseCookieOptions);
  },
};
