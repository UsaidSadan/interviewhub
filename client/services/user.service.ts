import api from "@/lib/axios";
import type { ApiSuccessResponse, User } from "@/types";

export const userService = {
  async updateProfile(data: Partial<User>) {
    const res = await api.patch<ApiSuccessResponse<{ user: User }>>("/users", data);
    return res.data.data.user;
  },

  async uploadAvatar(file: File) {
    const formData = new FormData();
    formData.append("avatar", file);

    const res = await api.post<ApiSuccessResponse<{ user: User }>>("/users/avatar", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data.data.user;
  },

  async getProfile(idOrUsername: string) {
    const res = await api.get<ApiSuccessResponse<{ user: User }>>(`/users/${idOrUsername}`);
    return res.data.data.user;
  },
};
