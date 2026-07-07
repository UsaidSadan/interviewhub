import { Progress, IProgress } from "../models/progress.model";
import mongoose from "mongoose";

export class ProgressRepository {
  /**
   * Upsert progress record. Creates if it doesn't exist, updates if it does.
   */
  async upsertProgress(
    userId: string,
    questionId: string,
    updateData: Partial<IProgress>
  ): Promise<IProgress> {
    return Progress.findOneAndUpdate(
      { user: userId, question: questionId },
      { $set: updateData },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    ).exec();
  }

  async findByUserAndQuestion(
    userId: string,
    questionId: string
  ): Promise<IProgress | null> {
    return Progress.findOne({ user: userId, question: questionId }).exec();
  }

  async getBookmarks(userId: string): Promise<IProgress[]> {
    return Progress.find({ user: userId, bookmarked: true })
      .populate({
        path: "question",
        populate: { path: "company", select: "name logo" },
      })
      .sort({ updatedAt: -1 })
      .exec();
  }

  async getSolvedQuestions(userId: string): Promise<IProgress[]> {
    return Progress.find({ user: userId, solved: true })
      .populate("question", "title difficulty topic")
      .sort({ solvedAt: -1 })
      .exec();
  }

  /**
   * Get total counts for user.
   */
  async getUserStats(userId: string) {
    const [solvedCount, bookmarkCount] = await Promise.all([
      Progress.countDocuments({ user: userId, solved: true }).exec(),
      Progress.countDocuments({ user: userId, bookmarked: true }).exec(),
    ]);

    return { solvedCount, bookmarkCount };
  }
}

export const progressRepository = new ProgressRepository();
