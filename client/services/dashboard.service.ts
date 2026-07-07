import api from "@/lib/axios";
import type { ApiSuccessResponse, DashboardStats } from "@/types";

export const dashboardService = {
  async getDashboard() {
    const res = await api.get<ApiSuccessResponse<DashboardStats>>("/dashboard");
    return res.data.data;
  }
};
