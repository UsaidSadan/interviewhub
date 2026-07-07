import { progressRepository } from "../repositories/progress.repository";
import { IProgress } from "../models/progress.model";
import { questionRepository } from "../repositories/question.repository";
import { ApiError } from "../utils/ApiError";
import { HttpStatus } from "../constants";

export class ProgressService {
  /**
   * Toggle solved status.
   */
  async toggleSolved(userId: string, questionId: string, solved: boolean): Promise<IProgress> {
    const question = await questionRepository.findById(questionId);
    if (!question) {
      throw ApiError.notFound("Question not found");
    }

    const updateData: Partial<IProgress> = { solved };
    if (solved) {
      updateData.solvedAt = new Date();
    } else {
      updateData.solvedAt = undefined;
    }

    return progressRepository.upsertProgress(userId, questionId, updateData);
  }

  /**
   * Toggle bookmark status.
   */
  async toggleBookmark(userId: string, questionId: string, bookmarked: boolean): Promise<IProgress> {
    const question = await questionRepository.findById(questionId);
    if (!question) {
      throw ApiError.notFound("Question not found");
    }

    return progressRepository.upsertProgress(userId, questionId, { bookmarked });
  }

  /**
   * Update personal notes.
   */
  async updateNote(userId: string, questionId: string, note: string): Promise<IProgress> {
    const question = await questionRepository.findById(questionId);
    if (!question) {
      throw ApiError.notFound("Question not found");
    }

    return progressRepository.upsertProgress(userId, questionId, { personalNotes: note });
  }

  /**
   * Get user bookmarks.
   */
  async getBookmarks(userId: string): Promise<IProgress[]> {
    return progressRepository.getBookmarks(userId);
  }

  /**
   * Get basic user stats (solved/bookmarks). 
   * Complex stats go in DashboardService.
   */
  async getStats(userId: string) {
    return progressRepository.getUserStats(userId);
  }
}

export const progressService = new ProgressService();
