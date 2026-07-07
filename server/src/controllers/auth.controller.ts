import { Request, Response } from "express";
import { authService } from "../services/auth.service";
import { ApiResponse } from "../utils/ApiResponse";
import { cookieUtils } from "../utils/cookie";
import { HttpStatus, Messages } from "../constants";
import { AuthenticatedRequest } from "../interfaces";
import { jwtUtils } from "../utils/jwt";

/**
 * Auth controller — thin handlers that delegate to the auth service.
 * No business logic here — just receive request, call service, return response.
 */
export class AuthController {
  /**
   * POST /api/v1/auth/signup
   */
  async signup(req: Request, res: Response): Promise<void> {
    const { name, email, password } = req.body;

    const result = await authService.signup({ name, email, password });

    res
      .status(HttpStatus.CREATED)
      .json(new ApiResponse(HttpStatus.CREATED, Messages.SIGNUP_SUCCESS, result));
  }

  /**
   * POST /api/v1/auth/login
   */
  async login(req: Request, res: Response): Promise<void> {
    const { email, password } = req.body;

    const result = await authService.login({ email, password });

    // Set auth cookies
    cookieUtils.setAuthCookies(res, {
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    });

    res
      .status(HttpStatus.OK)
      .json(
        new ApiResponse(HttpStatus.OK, Messages.LOGIN_SUCCESS, {
          user: result.user,
        })
      );
  }

  /**
   * POST /api/v1/auth/logout
   */
  async logout(req: Request, res: Response): Promise<void> {
    const refreshToken = req.cookies?.refreshToken;

    if (refreshToken) {
      try {
        // Decode to find which user owns this session, then remove it
        const payload = jwtUtils.verifyRefreshToken(refreshToken);
        await authService.logout(payload.id, refreshToken);
      } catch {
        // Token is invalid/expired anyway — just proceed to clear cookies
      }
    }

    cookieUtils.clearAuthCookies(res);

    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, Messages.LOGOUT_SUCCESS, null));
  }

  /**
   * POST /api/v1/auth/refresh
   */
  async refresh(req: Request, res: Response): Promise<void> {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      res.status(HttpStatus.UNAUTHORIZED).json({
        success: false,
        statusCode: HttpStatus.UNAUTHORIZED,
        message: Messages.UNAUTHORIZED,
      });
      return;
    }

    const tokens = await authService.refreshToken(refreshToken);

    cookieUtils.setAuthCookies(res, tokens);

    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, Messages.TOKEN_REFRESHED, null));
  }

  /**
   * GET /api/v1/auth/me
   */
  async getMe(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const userId = authReq.user!.id;

    const user = await authService.getCurrentUser(userId);

    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, Messages.FETCH_SUCCESS, { user }));
  }

  /**
   * POST /api/v1/auth/verify-email
   */
  async verifyEmail(req: Request, res: Response): Promise<void> {
    const { token } = req.body;

    await authService.verifyEmail(token);

    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, Messages.EMAIL_VERIFIED, null));
  }

  /**
   * POST /api/v1/auth/forgot-password
   */
  async forgotPassword(req: Request, res: Response): Promise<void> {
    const { email } = req.body;

    await authService.forgotPassword(email);

    // Always return success — prevents email enumeration
    res
      .status(HttpStatus.OK)
      .json(
        new ApiResponse(
          HttpStatus.OK,
          Messages.PASSWORD_RESET_EMAIL_SENT,
          null
        )
      );
  }

  /**
   * POST /api/v1/auth/reset-password
   */
  async resetPassword(req: Request, res: Response): Promise<void> {
    const { token, password } = req.body;

    await authService.resetPassword(token, password);

    // Clear cookies since all sessions are invalidated
    cookieUtils.clearAuthCookies(res);

    res
      .status(HttpStatus.OK)
      .json(
        new ApiResponse(HttpStatus.OK, Messages.PASSWORD_RESET_SUCCESS, null)
      );
  }
}

export const authController = new AuthController();
