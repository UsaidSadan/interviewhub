import { Question, IQuestion } from "../models/question.model";
import { PaginatedResult } from "../interfaces";
import mongoose from "mongoose";

export interface QuestionFilterOptions {
  page?: number;
  limit?: number;
  company?: string;
  topic?: string;
  difficulty?: string;
  search?: string;
  tags?: string; // comma separated
}

export class QuestionRepository {
  async create(data: Partial<IQuestion>): Promise<IQuestion> {
    const question = new Question(data);
    return question.save();
  }

  async findById(id: string): Promise<IQuestion | null> {
    return Question.findById(id).populate("company", "name slug logo").exec();
  }

  async findBySlug(slug: string): Promise<IQuestion | null> {
    return Question.findOne({ slug }).populate("company", "name slug logo").exec();
  }

  async updateById(id: string, data: Partial<IQuestion>): Promise<IQuestion | null> {
    return Question.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    })
      .populate("company", "name slug logo")
      .exec();
  }

  async deleteById(id: string): Promise<void> {
    await Question.findByIdAndDelete(id).exec();
  }

  /**
   * Search and filter questions.
   */
  async list(options: QuestionFilterOptions): Promise<PaginatedResult<IQuestion>> {
    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const filter: mongoose.FilterQuery<IQuestion> = {};

    if (options.search) {
      filter.$text = { $search: options.search };
    }

    if (options.company) {
      filter.company = options.company;
    }

    if (options.topic) {
      filter.topic = options.topic;
    }

    if (options.difficulty) {
      filter.difficulty = options.difficulty;
    }

    if (options.tags) {
      const tagArray = options.tags.split(",").map((t) => t.trim());
      filter.tags = { $in: tagArray };
    }

    const [data, total] = await Promise.all([
      Question.find(filter)
        .populate("company", "name slug logo")
        .sort(options.search ? { score: { $meta: "textScore" } } : { createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      Question.countDocuments(filter).exec(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}

export const questionRepository = new QuestionRepository();
