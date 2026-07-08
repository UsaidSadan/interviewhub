import { Request, Response } from "express";
import { questionService } from "../services/question.service";
import { ApiResponse } from "../utils/ApiResponse";
import { HttpStatus } from "../constants";

export class AdminQuestionController {
  async listQuestions(req: Request, res: Response) {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;
    const company = req.query.company as string;

    const result = await questionService.listQuestions({ page, limit, search, company });

    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Questions fetched successfully", result));
  }

  async createQuestion(req: Request, res: Response) {
    const question = await questionService.createQuestion(req.body);
    res
      .status(HttpStatus.CREATED)
      .json(new ApiResponse(HttpStatus.CREATED, "Question created successfully", { question }));
  }

  async updateQuestion(req: Request, res: Response) {
    const id = req.params.id as string;
    const question = await questionService.updateQuestion(id, req.body);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Question updated successfully", { question }));
  }

  async deleteQuestion(req: Request, res: Response) {
    const id = req.params.id as string;
    await questionService.deleteQuestion(id);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Question deleted successfully", null));
  }
}

export const adminQuestionController = new AdminQuestionController();
