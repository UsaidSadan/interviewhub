import api from "@/lib/axios";
import type { ApiSuccessResponse, User, Company, Question, PaginatedResult } from "@/types";

export interface DashboardStats {
  totalUsers: number;
  totalCompanies: number;
  totalQuestions: number;
  totalInterviews: number;
}

export const adminService = {
  // Analytics
  async getDashboardStats() {
    const res = await api.get<ApiSuccessResponse<DashboardStats>>("/admin/analytics/dashboard");
    return res.data.data;
  },

  // Users
  async listUsers(params?: { page?: number; limit?: number; search?: string }) {
    const res = await api.get<ApiSuccessResponse<PaginatedResult<User>>>("/admin/users", { params });
    return res.data.data;
  },
  
  async updateUserRole(userId: string, role: "user" | "admin") {
    const res = await api.patch<ApiSuccessResponse<{ user: User }>>(`/admin/users/${userId}/role`, { role });
    return res.data.data.user;
  },

  // Companies
  async listCompanies(params?: { page?: number; limit?: number; search?: string }) {
    const res = await api.get<ApiSuccessResponse<PaginatedResult<Company>>>("/admin/companies", { params });
    return res.data.data;
  },

  async createCompany(data: Partial<Company>) {
    const res = await api.post<ApiSuccessResponse<{ company: Company }>>("/admin/companies", data);
    return res.data.data.company;
  },

  async updateCompany(id: string, data: Partial<Company>) {
    const res = await api.patch<ApiSuccessResponse<{ company: Company }>>(`/admin/companies/${id}`, data);
    return res.data.data.company;
  },

  async deleteCompany(id: string) {
    await api.delete(`/admin/companies/${id}`);
  },

  // Questions
  async listQuestions(params?: { page?: number; limit?: number; search?: string; company?: string }) {
    const res = await api.get<ApiSuccessResponse<PaginatedResult<Question>>>("/admin/questions", { params });
    return res.data.data;
  },

  async createQuestion(data: Partial<Question>) {
    const res = await api.post<ApiSuccessResponse<{ question: Question }>>("/admin/questions", data);
    return res.data.data.question;
  },

  async updateQuestion(id: string, data: Partial<Question>) {
    const res = await api.patch<ApiSuccessResponse<{ question: Question }>>(`/admin/questions/${id}`, data);
    return res.data.data.question;
  },

  async deleteQuestion(id: string) {
    await api.delete(`/admin/questions/${id}`);
  }
};
