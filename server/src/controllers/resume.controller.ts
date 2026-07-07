import { Request, Response } from "express";
import { resumeService } from "../services/resume.service";
import { ApiResponse } from "../utils/ApiResponse";
import { HttpStatus } from "../constants";
import { AuthenticatedRequest } from "../interfaces";

export class ResumeController {
  async upload(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    
    // multer adds `file` to `req`
    const file = req.file;
    if (!file) {
      res.status(HttpStatus.BAD_REQUEST).json(new ApiResponse(HttpStatus.BAD_REQUEST, "No file uploaded", null));
      return;
    }

    const resume = await resumeService.uploadResume(authReq.user!.id, file);
    
    res
      .status(HttpStatus.CREATED)
      .json(new ApiResponse(HttpStatus.CREATED, "Resume uploaded successfully", { resume }));
  }

  async list(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const resumes = await resumeService.listResumes(authReq.user!.id);
    
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Resumes fetched successfully", { resumes }));
  }

  async delete(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    await resumeService.deleteResume(req.params.id as string, authReq.user!.id);
    
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Resume deleted successfully", null));
  }
}

export const resumeController = new ResumeController();
