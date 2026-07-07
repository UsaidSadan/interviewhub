import { Request, Response } from "express";
import { progressService } from "../services/progress.service";
import { ApiResponse } from "../utils/ApiResponse";
import { HttpStatus } from "../constants";
import { AuthenticatedRequest } from "../interfaces";

export class ProgressController {
  async toggleSolve(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const { solved } = req.body;
    
    const progress = await progressService.toggleSolved(
      authReq.user!.id,
      req.params.id as string,
      solved
    );
    
    res.status(HttpStatus.OK).json(new ApiResponse(HttpStatus.OK, "Solve status updated", { progress }));
  }

  async toggleBookmark(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const { bookmarked } = req.body;
    
    const progress = await progressService.toggleBookmark(
      authReq.user!.id,
      req.params.id as string,
      bookmarked
    );
    
    res.status(HttpStatus.OK).json(new ApiResponse(HttpStatus.OK, "Bookmark status updated", { progress }));
  }

  async updateNote(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const { note } = req.body;
    
    const progress = await progressService.updateNote(
      authReq.user!.id,
      req.params.id as string,
      note
    );
    
    res.status(HttpStatus.OK).json(new ApiResponse(HttpStatus.OK, "Note updated", { progress }));
  }

  async getBookmarks(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const bookmarks = await progressService.getBookmarks(authReq.user!.id);
    
    res.status(HttpStatus.OK).json(new ApiResponse(HttpStatus.OK, "Bookmarks fetched", { bookmarks }));
  }

  async getStats(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const stats = await progressService.getStats(authReq.user!.id);
    
    res.status(HttpStatus.OK).json(new ApiResponse(HttpStatus.OK, "Stats fetched", { stats }));
  }
}

export const progressController = new ProgressController();
