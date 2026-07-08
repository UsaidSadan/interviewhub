import { userRepository } from "../repositories/user.repository";
import { ApiError } from "../utils/ApiError";
import { PaginationOptions, PaginatedResult } from "../interfaces";
import { IUser } from "../models/user.model";
import { HttpStatus } from "../constants";

export class AdminUserService {
  /**
   * List users with pagination and search.
   */
  async listUsers(
    options: PaginationOptions,
    search?: string
  ): Promise<PaginatedResult<IUser>> {
    return userRepository.list(options, search);
  }

  /**
   * Update a user's role.
   */
  async updateUserRole(userId: string, role: "user" | "admin"): Promise<IUser> {
    const user = await userRepository.updateById(userId, { role });
    if (!user) {
      throw new ApiError(HttpStatus.NOT_FOUND, "User not found");
    }
    return user;
  }
}

export const adminUserService = new AdminUserService();
