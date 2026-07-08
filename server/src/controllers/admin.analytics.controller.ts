import { Request, Response } from "express";
import { adminAnalyticsService } from "../services/admin.analytics.service";
import { ApiResponse } from "../utils/ApiResponse";
import { HttpStatus } from "../constants";

export class AdminAnalyticsController {
  async getDashboardStats(_req: Request, res: Response) {
    const stats = await adminAnalyticsService.getDashboardStats();

    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Admin stats fetched", stats));
  }
}

export const adminAnalyticsController = new AdminAnalyticsController();
