import { userRepository } from "../repositories/user.repository";
import { emailService } from "./email.service";
import { ApiError } from "../utils/ApiError";
import { jwtUtils, TokenPayload } from "../utils/jwt";
import { passwordUtils } from "../utils/password";
import { cryptoUtils } from "../utils/crypto";
import { HttpStatus, Messages } from "../constants";
import { IUser } from "../models/user.model";

/**
 * Auth service — all authentication business logic.
 * Controllers call this service; this service calls repositories.
 */
export class AuthService {
  /**
   * Register a new user.
   *
   * Flow:
   * 1. Check if email already exists
   * 2. Hash the password
   * 3. Create the user
   * 4. Generate verification token
   * 5. Send verification email
   * 6. Return safe user object (no password/tokens)
   */
  async signup(data: {
    name: string;
    email: string;
    password: string;
  }): Promise<{ user: IUser }> {
    // 1. Check duplicate
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw ApiError.conflict(Messages.EMAIL_ALREADY_EXISTS);
    }

    // 2. Hash password
    const hashedPassword = await passwordUtils.hash(data.password);

    // 3. Create user
    const user = await userRepository.create({
      name: data.name,
      email: data.email.toLowerCase(),
      password: hashedPassword,
    });

    // 4. Generate verification token
    const rawToken = cryptoUtils.generateToken();
    const hashedToken = cryptoUtils.hashToken(rawToken);
    const expiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    await userRepository.setVerificationToken(
      user._id.toString(),
      hashedToken,
      expiry
    );

    // 5. Send verification email (non-blocking)
    emailService.sendVerificationEmail(user.email, user.name, rawToken);

    // 6. Return safe user (toJSON transform strips sensitive fields)
    return { user };
  }

  /**
   * Authenticate a user.
   *
   * Flow:
   * 1. Find user by email (including password)
   * 2. Compare passwords
   * 3. Check if email is verified
   * 4. Generate token pair
   * 5. Save refresh token to DB
   * 6. Return user + tokens
   */
  async login(data: {
    email: string;
    password: string;
  }): Promise<{
    user: IUser;
    accessToken: string;
    refreshToken: string;
  }> {
    // 1. Find user with password
    const user = await userRepository.findByEmail(data.email, true);
    if (!user) {
      throw ApiError.unauthorized(Messages.INVALID_CREDENTIALS);
    }

    // 2. Compare passwords
    const isPasswordValid = await passwordUtils.compare(
      data.password,
      user.password
    );
    if (!isPasswordValid) {
      throw ApiError.unauthorized(Messages.INVALID_CREDENTIALS);
    }

    // 3. Check verification
    if (!user.isVerified) {
      throw new ApiError(HttpStatus.FORBIDDEN, Messages.EMAIL_NOT_VERIFIED);
    }

    // 4. Generate tokens
    const tokenPayload: TokenPayload = {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    };
    const tokens = jwtUtils.generateTokenPair(tokenPayload);

    // 5. Save refresh token
    await userRepository.addRefreshToken(
      user._id.toString(),
      tokens.refreshToken
    );

    // 6. Return
    return {
      user,
      ...tokens,
    };
  }

  /**
   * Refresh access token using refresh token.
   *
   * Flow:
   * 1. Verify the refresh token JWT
   * 2. Get stored refresh token from DB
   * 3. Compare tokens (rotation detection)
   * 4. Generate new token pair
   * 5. Save new refresh token (rotation)
   */
  async refreshToken(currentRefreshToken: string): Promise<{
    accessToken: string;
    refreshToken: string;
  }> {
    // 1. Verify JWT
    let payload: TokenPayload;
    try {
      payload = jwtUtils.verifyRefreshToken(currentRefreshToken);
    } catch {
      throw ApiError.unauthorized(Messages.INVALID_TOKEN);
    }

    // 2. Get stored tokens
    const storedTokens = await userRepository.getRefreshTokens(payload.id);

    // 3. Compare — if it doesn't match any, someone may have stolen the token
    if (!storedTokens.includes(currentRefreshToken)) {
      // Potential token theft — invalidate all sessions
      await userRepository.clearAllRefreshTokens(payload.id);
      throw ApiError.unauthorized(Messages.INVALID_TOKEN);
    }

    // 4. Generate new pair (rotation)
    const newTokens = jwtUtils.generateTokenPair({
      id: payload.id,
      email: payload.email,
      role: payload.role,
    });

    // 5. Replace the old refresh token with the new one
    await userRepository.replaceRefreshToken(
      payload.id,
      currentRefreshToken,
      newTokens.refreshToken
    );

    return newTokens;
  }

  /**
   * Logout — clear specific refresh token from DB.
   */
  async logout(userId: string, currentRefreshToken: string): Promise<void> {
    await userRepository.removeRefreshToken(userId, currentRefreshToken);
  }

  /**
   * Get current authenticated user.
   */
  async getCurrentUser(userId: string): Promise<IUser> {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw ApiError.notFound("User not found");
    }
    return user;
  }

  /**
   * Verify email address.
   *
   * Flow:
   * 1. Hash the raw token
   * 2. Find user with matching (unexpired) verification token
   * 3. Mark as verified
   */
  async verifyEmail(rawToken: string): Promise<void> {
    const hashedToken = cryptoUtils.hashToken(rawToken);

    const user = await userRepository.findByVerificationToken(hashedToken);
    if (!user) {
      throw ApiError.badRequest(Messages.INVALID_TOKEN);
    }

    await userRepository.verifyUser(user._id.toString());
  }

  /**
   * Forgot password — generate reset token and send email.
   *
   * Security: Always return success message regardless of whether
   * the email exists — prevents email enumeration.
   */
  async forgotPassword(email: string): Promise<void> {
    const user = await userRepository.findByEmail(email);

    if (user) {
      const rawToken = cryptoUtils.generateToken();
      const hashedToken = cryptoUtils.hashToken(rawToken);
      const expiry = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

      await userRepository.setResetToken(
        user._id.toString(),
        hashedToken,
        expiry
      );

      // Send email (non-blocking)
      emailService.sendPasswordResetEmail(user.email, user.name, rawToken);
    }

    // Always returns void — no indication of whether email exists
  }

  /**
   * Reset password using token.
   *
   * Flow:
   * 1. Hash the raw token
   * 2. Find user with matching (unexpired) reset token
   * 3. Hash new password
   * 4. Update password + clear reset token + invalidate sessions
   */
  async resetPassword(rawToken: string, newPassword: string): Promise<void> {
    const hashedToken = cryptoUtils.hashToken(rawToken);

    const user = await userRepository.findByResetToken(hashedToken);
    if (!user) {
      throw ApiError.badRequest(Messages.INVALID_TOKEN);
    }

    const hashedPassword = await passwordUtils.hash(newPassword);

    await userRepository.resetPassword(user._id.toString(), hashedPassword);
  }
}

export const authService = new AuthService();
