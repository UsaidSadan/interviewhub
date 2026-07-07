import { noteRepository, NoteFilterOptions } from "../repositories/note.repository";
import { INote } from "../models/note.model";
import { ApiError } from "../utils/ApiError";
import { HttpStatus } from "../constants";
import { PaginatedResult } from "../interfaces";

export class NoteService {
  async createNote(userId: string, data: any): Promise<INote> {
    // Sanitize input if needed (e.g. DOMPurify on frontend, but good to ensure no raw HTML script tags here)
    // Zod will handle basic validation.
    return noteRepository.create({ ...data, user: userId });
  }

  async getNote(id: string, userId: string): Promise<INote> {
    const note = await noteRepository.findByIdAndUser(id, userId);
    if (!note) {
      throw ApiError.notFound("Note not found");
    }
    return note;
  }

  async updateNote(id: string, userId: string, data: any): Promise<INote> {
    const note = await noteRepository.updateByIdAndUser(id, userId, data);
    if (!note) {
      throw ApiError.notFound("Note not found");
    }
    return note;
  }

  async deleteNote(id: string, userId: string): Promise<void> {
    const note = await noteRepository.deleteByIdAndUser(id, userId);
    if (!note) {
      throw ApiError.notFound("Note not found");
    }
  }

  async listNotes(options: NoteFilterOptions): Promise<PaginatedResult<INote>> {
    return noteRepository.list(options);
  }
}

export const noteService = new NoteService();
