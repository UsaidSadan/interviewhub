import api from "@/lib/axios";
import type { ApiSuccessResponse, Company, PaginatedResult } from "@/types";

export const companyService = {
  async listCompanies(params?: { page?: number; limit?: number; search?: string }) {
    const res = await api.get<ApiSuccessResponse<PaginatedResult<Company>>>("/companies", { params });
    return res.data.data;
  },

  async getCompanyBySlug(slug: string) {
    const res = await api.get<ApiSuccessResponse<{ company: Company }>>(`/companies/${slug}`);
    return res.data.data.company;
  },
};
