import { z } from "zod";
import mongoose from "mongoose";

const objectIdSchema = z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
  message: "Invalid ObjectId",
});

export const createNoteSchema = z.object({
  title: z.string().trim().max(150).optional(),
  content: z.string().optional(),
  tags: z.array(z.string().trim()).optional(),
  pinned: z.boolean().optional(),
  relatedQuestion: objectIdSchema.optional(),
  relatedCompany: objectIdSchema.optional(),
});

export const updateNoteSchema = createNoteSchema.partial();
