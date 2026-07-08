import { User, IUser } from "../models/user.model";

/**
 * User repository — all database operations for the User model.
 * Business logic does NOT belong here.
 */
export class UserRepository {
  /**
   * Create a new user.
   */
  async create(data: Partial<IUser>): Promise<IUser> {
    const user = new User(data);
    return user.save();
  }

  /**
   * Find user by email (includes password for auth checks).
   */
  async findByEmail(
    email: string,
    includePassword = false
  ): Promise<IUser | null> {
    const query = User.findOne({ email: email.toLowerCase() });
    if (includePassword) {
      query.select("+password");
    }
    return query.exec();
  }

  /**
   * Find user by ID.
   */
  async findById(
    id: string,
    includeFields?: string
  ): Promise<IUser | null> {
    const query = User.findById(id);
    if (includeFields) {
      query.select(includeFields);
    }
    return query.exec();
  }

  /**
   * Update user by ID.
   */
  async updateById(
    id: string,
    data: Partial<IUser>
  ): Promise<IUser | null> {
    return User.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).exec();
  }

  /**
   * Add a refresh token to the array (max 5 sessions).
   */
  async addRefreshToken(id: string, token: string): Promise<void> {
    await User.findByIdAndUpdate(id, {
      $push: {
        refreshTokens: {
          $each: [token],
          $slice: -5, // Keep only the 5 most recent sessions
        },
      },
    }).exec();
  }

  /**
   * Remove a specific refresh token from the array.
   */
  async removeRefreshToken(id: string, token: string): Promise<void> {
    await User.findByIdAndUpdate(id, {
      $pull: { refreshTokens: token },
    }).exec();
  }

  /**
   * Replace an old refresh token with a new one (rotation).
   */
  async replaceRefreshToken(
    id: string,
    oldToken: string,
    newToken: string
  ): Promise<void> {
    await User.updateOne(
      { _id: id, refreshTokens: oldToken },
      { $set: { "refreshTokens.$": newToken } }
    ).exec();
  }

  /**
   * Clear all refresh tokens (used when theft is detected or for force-logout).
   */
  async clearAllRefreshTokens(id: string): Promise<void> {
    await User.findByIdAndUpdate(id, { refreshTokens: [] }).exec();
  }

  /**
   * Get all stored refresh tokens for a user.
   */
  async getRefreshTokens(id: string): Promise<string[]> {
    const user = await User.findById(id).select("+refreshTokens").exec();
    return user?.refreshTokens || [];
  }

  /**
   * Set verification token and expiry.
   */
  async setVerificationToken(
    id: string,
    token: string,
    expiry: Date
  ): Promise<void> {
    await User.findByIdAndUpdate(id, {
      verificationToken: token,
      verificationTokenExpiry: expiry,
    }).exec();
  }

  /**
   * Find user by hashed verification token (unexpired).
   */
  async findByVerificationToken(hashedToken: string): Promise<IUser | null> {
    return User.findOne({
      verificationToken: hashedToken,
      verificationTokenExpiry: { $gt: new Date() },
    })
      .select("+verificationToken +verificationTokenExpiry")
      .exec();
  }

  /**
   * Mark user as verified and clear verification token.
   */
  async verifyUser(id: string): Promise<void> {
    await User.findByIdAndUpdate(id, {
      isVerified: true,
      verificationToken: undefined,
      verificationTokenExpiry: undefined,
    }).exec();
  }

  /**
   * Set password reset token and expiry.
   */
  async setResetToken(
    id: string,
    token: string,
    expiry: Date
  ): Promise<void> {
    await User.findByIdAndUpdate(id, {
      resetPasswordToken: token,
      resetPasswordExpiry: expiry,
    }).exec();
  }

  /**
   * Find user by hashed reset token (unexpired).
   */
  async findByResetToken(hashedToken: string): Promise<IUser | null> {
    return User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpiry: { $gt: new Date() },
    })
      .select("+resetPasswordToken +resetPasswordExpiry")
      .exec();
  }

  /**
   * Reset password and clear reset token + refresh token.
   */
  async resetPassword(id: string, hashedPassword: string): Promise<void> {
    await User.findByIdAndUpdate(id, {
      password: hashedPassword,
      resetPasswordToken: undefined,
      resetPasswordExpiry: undefined,
      refreshTokens: [], // Invalidate all sessions
    }).exec();
  }

  /**
   * List users with pagination and optional search by email/name.
   */
  async list(options: import("../interfaces").PaginationOptions, query?: string): Promise<import("../interfaces").PaginatedResult<IUser>> {
    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const filter: import("mongoose").FilterQuery<IUser> = {};
    if (query) {
      filter.$or = [
        { name: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } }
      ];
    }

    const [data, total] = await Promise.all([
      User.find(filter)
        .sort(options.sortBy ? { [options.sortBy]: options.sortOrder === "desc" ? -1 : 1 } : { createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      User.countDocuments(filter).exec(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}

export const userRepository = new UserRepository();
