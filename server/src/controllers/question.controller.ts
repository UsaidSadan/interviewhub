import { Request, Response } from "express";
import { questionService } from "../services/question.service";
import { ApiResponse } from "../utils/ApiResponse";
import { HttpStatus } from "../constants";
import { QuestionFilterOptions } from "../repositories/question.repository";

export class QuestionController {
  async create(req: Request, res: Response): Promise<void> {
    const question = await questionService.createQuestion(req.body);
    res
      .status(HttpStatus.CREATED)
      .json(new ApiResponse(HttpStatus.CREATED, "Question created successfully", { question }));
  }

  async get(req: Request, res: Response): Promise<void> {
    const question = await questionService.getQuestionBySlug(req.params.slug as string);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Question fetched successfully", { question }));
  }

  async update(req: Request, res: Response): Promise<void> {
    const question = await questionService.updateQuestion(req.params.id as string, req.body);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Question updated successfully", { question }));
  }

  async delete(req: Request, res: Response): Promise<void> {
    await questionService.deleteQuestion(req.params.id as string);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Question deleted successfully", null));
  }

  async list(req: Request, res: Response): Promise<void> {
    const options: QuestionFilterOptions = {
      page: parseInt(req.query.page as string) || 1,
      limit: parseInt(req.query.limit as string) || 10,
      search: req.query.search as string,
      company: req.query.company as string,
      topic: req.query.topic as string,
      difficulty: req.query.difficulty as string,
      tags: req.query.tags as string,
    };

    const result = await questionService.listQuestions(options);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Questions fetched successfully", result));
  }
}

export const questionController = new QuestionController();
