import api from "@/lib/axios";
import type { ApiSuccessResponse, Question, PaginatedResult } from "@/types";

export interface QuestionFilters {
  page?: number;
  limit?: number;
  search?: string;
  company?: string;
  topic?: string;
  difficulty?: string;
  tags?: string;
}

export const questionService = {
  async listQuestions(params?: QuestionFilters) {
    const res = await api.get<ApiSuccessResponse<PaginatedResult<Question>>>("/questions", { params });
    return res.data.data;
  },

  async getQuestionBySlug(slug: string) {
    const res = await api.get<ApiSuccessResponse<{ question: Question }>>(`/questions/${slug}`);
    return res.data.data.question;
  },
};
