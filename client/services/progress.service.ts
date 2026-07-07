import api from "@/lib/axios";
import type { ApiSuccessResponse, Progress } from "@/types";

export const progressService = {
  async toggleSolve(questionId: string, solved: boolean) {
    const res = await api.patch<ApiSuccessResponse<{ progress: Progress }>>(`/questions/${questionId}/solve`, { solved });
    return res.data.data.progress;
  },

  async toggleBookmark(questionId: string, bookmarked: boolean) {
    const res = await api.patch<ApiSuccessResponse<{ progress: Progress }>>(`/questions/${questionId}/bookmark`, { bookmarked });
    return res.data.data.progress;
  },

  async updateNote(questionId: string, note: string) {
    const res = await api.patch<ApiSuccessResponse<{ progress: Progress }>>(`/questions/${questionId}/note`, { note });
    return res.data.data.progress;
  },

  async getBookmarks() {
    const res = await api.get<ApiSuccessResponse<{ bookmarks: Progress[] }>>("/bookmarks");
    return res.data.data.bookmarks;
  }
};
