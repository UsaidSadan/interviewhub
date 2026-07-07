import { questionRepository, QuestionFilterOptions } from "../repositories/question.repository";
import { companyRepository } from "../repositories/company.repository";
import { ApiError } from "../utils/ApiError";
import { HttpStatus } from "../constants";
import { IQuestion } from "../models/question.model";
import { PaginatedResult } from "../interfaces";

export class QuestionService {
  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  }

  async createQuestion(data: any): Promise<IQuestion> {
    // 1. Verify company exists
    const company = await companyRepository.findById(data.company);
    if (!company) {
      throw new ApiError(HttpStatus.NOT_FOUND, "Company not found");
    }

    // 2. Generate slug
    let baseSlug = this.generateSlug(data.title);
    let slug = baseSlug;
    
    // Simple deduplication for slug
    let existing = await questionRepository.findBySlug(slug);
    let counter = 1;
    while (existing) {
      slug = `${baseSlug}-${counter}`;
      existing = await questionRepository.findBySlug(slug);
      counter++;
    }

    // 3. Create question
    const question = await questionRepository.create({ ...data, slug });

    // 4. Update company totalQuestions count
    await companyRepository.updateQuestionCount(company._id.toString(), 1);

    return question;
  }

  async getQuestionBySlug(slug: string): Promise<IQuestion> {
    const question = await questionRepository.findBySlug(slug);
    if (!question) {
      throw ApiError.notFound("Question not found");
    }
    return question;
  }

  async updateQuestion(id: string, data: any): Promise<IQuestion> {
    // If title changes, we don't necessarily update slug to prevent breaking links,
    // but we could. For now, we only update provided fields.
    const question = await questionRepository.updateById(id, data);
    if (!question) {
      throw ApiError.notFound("Question not found");
    }
    return question;
  }

  async deleteQuestion(id: string): Promise<void> {
    const question = await questionRepository.findById(id);
    if (!question) {
      throw ApiError.notFound("Question not found");
    }

    await questionRepository.deleteById(id);

    // Decrement company question count
    await companyRepository.updateQuestionCount(question.company.toString(), -1);
  }

  async listQuestions(options: QuestionFilterOptions): Promise<PaginatedResult<IQuestion>> {
    return questionRepository.list(options);
  }
}

export const questionService = new QuestionService();
