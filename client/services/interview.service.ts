import api from "@/lib/axios";
import type { ApiSuccessResponse, Interview } from "@/types";

export const interviewService = {
  async getMyInterviews() {
    const res = await api.get<ApiSuccessResponse<{ interviews: Interview[] }>>("/interviews");
    return res.data.data.interviews;
  },

  async getUpcomingInterviews() {
    const res = await api.get<ApiSuccessResponse<{ interviews: Interview[] }>>("/interviews/upcoming");
    return res.data.data.interviews;
  },

  async createInterview(data: Partial<Interview>) {
    const res = await api.post<ApiSuccessResponse<{ interview: Interview }>>("/interviews", data);
    return res.data.data.interview;
  },

  async updateInterview(id: string, data: Partial<Interview>) {
    const res = await api.patch<ApiSuccessResponse<{ interview: Interview }>>(`/interviews/${id}`, data);
    return res.data.data.interview;
  },

  async deleteInterview(id: string) {
    const res = await api.delete<ApiSuccessResponse<null>>(`/interviews/${id}`);
    return res.data.data;
  }
};
