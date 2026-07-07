import api from "@/lib/axios";
import type { ApiSuccessResponse, Note, PaginatedResult } from "@/types";

export interface NoteFilters {
  page?: number;
  limit?: number;
  search?: string;
  tags?: string;
  pinned?: boolean;
}

export const noteService = {
  async listNotes(params?: NoteFilters) {
    const res = await api.get<ApiSuccessResponse<PaginatedResult<Note>>>("/notes", { params });
    return res.data.data;
  },

  async getNote(id: string) {
    const res = await api.get<ApiSuccessResponse<{ note: Note }>>(`/notes/${id}`);
    return res.data.data.note;
  },

  async createNote(data: Partial<Note>) {
    const res = await api.post<ApiSuccessResponse<{ note: Note }>>("/notes", data);
    return res.data.data.note;
  },

  async updateNote(id: string, data: Partial<Note>) {
    const res = await api.patch<ApiSuccessResponse<{ note: Note }>>(`/notes/${id}`, data);
    return res.data.data.note;
  },

  async deleteNote(id: string) {
    await api.delete(`/notes/${id}`);
  }
};
