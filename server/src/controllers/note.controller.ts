import { Request, Response } from "express";
import { noteService } from "../services/note.service";
import { ApiResponse } from "../utils/ApiResponse";
import { HttpStatus } from "../constants";
import { AuthenticatedRequest } from "../interfaces";
import { NoteFilterOptions } from "../repositories/note.repository";

export class NoteController {
  async create(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const note = await noteService.createNote(authReq.user!.id, req.body);
    res
      .status(HttpStatus.CREATED)
      .json(new ApiResponse(HttpStatus.CREATED, "Note created", { note }));
  }

  async get(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const note = await noteService.getNote(req.params.id as string, authReq.user!.id);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Note fetched", { note }));
  }

  async update(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    const note = await noteService.updateNote(req.params.id as string, authReq.user!.id, req.body);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Note updated", { note }));
  }

  async delete(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    await noteService.deleteNote(req.params.id as string, authReq.user!.id);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Note deleted", null));
  }

  async list(req: Request, res: Response): Promise<void> {
    const authReq = req as AuthenticatedRequest;
    
    let pinned: boolean | undefined = undefined;
    if (req.query.pinned === "true") pinned = true;
    if (req.query.pinned === "false") pinned = false;

    const options: NoteFilterOptions = {
      userId: authReq.user!.id,
      page: parseInt(req.query.page as string) || 1,
      limit: parseInt(req.query.limit as string) || 10,
      search: req.query.search as string,
      tags: req.query.tags as string,
      pinned,
    };

    const result = await noteService.listNotes(options);
    res
      .status(HttpStatus.OK)
      .json(new ApiResponse(HttpStatus.OK, "Notes fetched", result));
  }
}

export const noteController = new NoteController();
