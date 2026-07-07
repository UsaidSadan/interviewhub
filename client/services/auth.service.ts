import api from "@/lib/axios";
import type {
  AuthResponse,
  LoginPayload,
  SignupPayload,
  ApiSuccessResponse,
  User,
} from "@/types";

/**
 * Auth API service — all auth-related API calls.
 * Uses the pre-configured Axios instance with credentials.
 */
export const authService = {
  async signup(data: SignupPayload) {
    const res = await api.post<AuthResponse>("/auth/signup", data);
    return res.data;
  },

  async login(data: LoginPayload) {
    const res = await api.post<AuthResponse>("/auth/login", data);
    return res.data;
  },

  async logout() {
    const res = await api.post<ApiSuccessResponse>("/auth/logout");
    return res.data;
  },

  async refresh() {
    const res = await api.post<ApiSuccessResponse>("/auth/refresh");
    return res.data;
  },

  async getCurrentUser() {
    const res = await api.get<ApiSuccessResponse<{ user: User }>>("/auth/me");
    return res.data;
  },

  async forgotPassword(email: string) {
    const res = await api.post<ApiSuccessResponse>("/auth/forgot-password", {
      email,
    });
    return res.data;
  },

  async resetPassword(data: {
    token: string;
    password: string;
    confirmPassword: string;
  }) {
    const res = await api.post<ApiSuccessResponse>(
      "/auth/reset-password",
      data
    );
    return res.data;
  },

  async verifyEmail(token: string) {
    const res = await api.post<ApiSuccessResponse>("/auth/verify-email", {
      token,
    });
    return res.data;
  },
};
