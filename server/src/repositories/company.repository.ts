import { Company, ICompany } from "../models/company.model";
import { PaginationOptions, PaginatedResult } from "../interfaces";
import mongoose from "mongoose";

/**
 * Company repository.
 */
export class CompanyRepository {
  async create(data: Partial<ICompany>): Promise<ICompany> {
    const company = new Company(data);
    return company.save();
  }

  async findById(id: string): Promise<ICompany | null> {
    return Company.findById(id).exec();
  }

  async findBySlug(slug: string): Promise<ICompany | null> {
    return Company.findOne({ slug }).exec();
  }

  async updateById(id: string, data: Partial<ICompany>): Promise<ICompany | null> {
    return Company.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).exec();
  }

  async deleteById(id: string): Promise<void> {
    await Company.findByIdAndDelete(id).exec();
  }

  /**
   * List companies with pagination and optional search.
   */
  async list(
    options: PaginationOptions,
    query?: string
  ): Promise<PaginatedResult<ICompany>> {
    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const filter: mongoose.FilterQuery<ICompany> = {};

    if (query) {
      filter.$text = { $search: query };
    }

    const [data, total] = await Promise.all([
      Company.find(filter)
        .sort(options.sortBy ? { [options.sortBy]: options.sortOrder === "desc" ? -1 : 1 } : { name: 1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      Company.countDocuments(filter).exec(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  /**
   * Increment or decrement total questions.
   */
  async updateQuestionCount(id: string, increment: number): Promise<void> {
    await Company.findByIdAndUpdate(id, {
      $inc: { totalQuestions: increment },
    }).exec();
  }
}

export const companyRepository = new CompanyRepository();
