import crypto from "crypto";

/**
 * Crypto utility for generating secure random tokens.
 * Used for email verification and password reset tokens.
 */
export const cryptoUtils = {
  /**
   * Generate a random hex token.
   */
  generateToken(bytes = 32): string {
    return crypto.randomBytes(bytes).toString("hex");
  },

  /**
   * Hash a token with SHA-256 for safe database storage.
   * We store the hash and compare against it — never store raw tokens.
   */
  hashToken(token: string): string {
    return crypto.createHash("sha256").update(token).digest("hex");
  },
};
