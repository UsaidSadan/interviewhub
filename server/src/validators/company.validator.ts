import { z } from "zod";

export const createCompanySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  description: z.string().trim().min(10, "Description must be at least 10 characters"),
  logo: z.string().url().optional(),
  tags: z.array(z.string().trim()).optional(),
});

export const updateCompanySchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  description: z.string().trim().min(10).optional(),
  logo: z.string().url().optional(),
  tags: z.array(z.string().trim()).optional(),
});
