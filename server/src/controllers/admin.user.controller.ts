import { Request, Response } from "express";
import { adminUserService } from "../services/admin.user.service";
import { ApiResponse } from "../utils/ApiResponse";
import { HttpStatus } from "../constants";

export class AdminUserController {
  async listUsers(req: Request, res: Response) {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;

    const result = await adminUserService.listUsers({ page, limit }, search);

    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Users fetched successfully", result));
  }

  async updateUserRole(req: Request, res: Response) {
    const id = req.params.id as string;
    const { role } = req.body;

    const user = await adminUserService.updateUserRole(id, role);

    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "User role updated", { user }));
  }
}

export const adminUserController = new AdminUserController();
