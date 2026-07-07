import { Request, Response } from "express";
import { interviewService } from "../services/interview.service";
import { ApiResponse } from "../utils/ApiResponse";
import { HttpStatus } from "../constants";
import { AuthenticatedRequest } from "../interfaces";

export class InterviewController {
  async createInterview(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const interview = await interviewService.createInterview(authReq.user!.id, req.body);
    
    res
      .status(HttpStatus.CREATED)
      .json(new ApiResponse(HttpStatus.CREATED, "Interview scheduled successfully", { interview }));
  }

  async getMyInterviews(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const interviews = await interviewService.getInterviewsByUser(authReq.user!.id);
    
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Interviews fetched successfully", { interviews }));
  }

  async getUpcomingInterviews(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const interviews = await interviewService.getUpcomingInterviews(authReq.user!.id);
    
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Upcoming interviews fetched successfully", { interviews }));
  }

  async updateInterview(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const interview = await interviewService.updateInterview(authReq.user!.id, req.params.id as string, req.body);
    
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Interview updated successfully", { interview }));
  }

  async deleteInterview(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    await interviewService.deleteInterview(authReq.user!.id, req.params.id as string);
    
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Interview deleted successfully", null));
  }
}

export const interviewController = new InterviewController();
