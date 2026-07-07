import bcrypt from "bcrypt";

const SALT_ROUNDS = 12;

/**
 * Reusable password utility.
 * All bcrypt operations go through here — never call bcrypt directly in services.
 */
export const passwordUtils = {
  /**
   * Hash a plain-text password.
   */
  async hash(password: string): Promise<string> {
    return bcrypt.hash(password, SALT_ROUNDS);
  },

  /**
   * Compare a plain-text password with a hash.
   */
  async compare(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  },
};
