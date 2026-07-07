import { Request, Response } from "express";
import { dashboardService } from "../services/dashboard.service";
import { ApiResponse } from "../utils/ApiResponse";
import { HttpStatus } from "../constants";
import { AuthenticatedRequest } from "../interfaces";

export class DashboardController {
  async getDashboard(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    
    const data = await dashboardService.getDashboardData(authReq.user!.id);
    
    res.status(HttpStatus.OK).json(new ApiResponse(HttpStatus.OK, "Dashboard data fetched", data));
  }
}

export const dashboardController = new DashboardController();
