import { z } from "zod";

export const toggleProgressSchema = z.object({
  solved: z.boolean().optional(),
  bookmarked: z.boolean().optional(),
});

export const updateNoteSchema = z.object({
  note: z.string().max(2000, "Note is too long").trim(),
});
