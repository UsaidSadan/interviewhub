import { z } from "zod";
import mongoose from "mongoose";

// Helper to validate MongoDB ObjectId
const objectIdSchema = z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
  message: "Invalid ObjectId",
});

export const createQuestionSchema = z.object({
  title: z.string().trim().min(3).max(150),
  company: objectIdSchema,
  topic: z.string().trim().min(2),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  description: z.string().trim().min(10),
  hints: z.array(z.string().trim()).optional(),
  solution: z.string().optional(),
  externalLink: z.string().url().optional().or(z.literal("")),
  tags: z.array(z.string().trim()).optional(),
  estimatedTime: z.number().min(1).optional(),
});

export const updateQuestionSchema = createQuestionSchema.partial();
