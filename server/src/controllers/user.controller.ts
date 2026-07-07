import { Request, Response } from "express";
import { userService } from "../services/user.service";
import { ApiResponse } from "../utils/ApiResponse";
import { HttpStatus } from "../constants";
import { AuthenticatedRequest } from "../interfaces";

export class UserController {
  async updateProfile(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const user = await userService.updateProfile(authReq.user!.id, req.body);
    
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Profile updated", { user }));
  }

  async uploadAvatar(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    
    const file = req.file;
    if (!file) {
      res.status(HttpStatus.BAD_REQUEST).json(new ApiResponse(HttpStatus.BAD_REQUEST, "No avatar provided", null));
      return;
    }

    const user = await userService.uploadAvatar(authReq.user!.id, file);
    
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Avatar updated", { user }));
  }

  async getProfile(req: Request, res: Response): Promise<void> {
    const user = await userService.getProfile(req.params.id as string);
    
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Profile fetched", { user }));
  }
}

export const userController = new UserController();
