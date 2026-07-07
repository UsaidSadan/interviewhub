import { userRepository } from "../repositories/user.repository";
import { uploadService } from "../services/upload.service";
import { IUser } from "../models/user.model";
import { ApiError } from "../utils/ApiError";
import { HttpStatus } from "../constants";

export class UserService {
  async updateProfile(userId: string, data: Partial<IUser>): Promise<IUser> {
    const user = await userRepository.updateById(userId, data);
    if (!user) {
      throw ApiError.notFound("User not found");
    }
    return user;
  }

  async uploadAvatar(userId: string, file: Express.Multer.File): Promise<IUser> {
    if (!file) {
      throw new ApiError(HttpStatus.BAD_REQUEST, "No file provided");
    }

    if (file.size > 2 * 1024 * 1024) {
      throw new ApiError(HttpStatus.BAD_REQUEST, "Avatar is too large. Max 2MB allowed.");
    }

    if (!file.mimetype.startsWith("image/")) {
      throw new ApiError(HttpStatus.BAD_REQUEST, "Only image files are allowed for avatars.");
    }

    // Upload to Cloudinary
    const { url } = await uploadService.uploadFile(file.buffer, "avatars", `avatar-${userId}`);

    // Update user record
    const user = await userRepository.updateById(userId, { avatar: url });
    if (!user) {
      throw ApiError.notFound("User not found");
    }

    return user;
  }

  async getProfile(usernameOrId: string): Promise<IUser> {
    // In a real app we might lookup by a unique username. Here we just use ID for simplicity,
    // or we can lookup by ID.
    const user = await userRepository.findById(usernameOrId);
    if (!user) {
      throw ApiError.notFound("User not found");
    }
    return user;
  }
}

export const userService = new UserService();
