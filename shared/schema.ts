import { z } from "zod";
import { createInsertSchema } from "drizzle-zod";

export const toolSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  categoryIds: z.array(z.string()),
  tags: z.array(z.string()),
  pricing: z.enum(["free", "freemium", "paid"]),
  website: z.string().url(),
  addedAt: z.string().optional(),
});

export const categorySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  icon: z.string(),
  color: z.string(),
  toolCount: z.number(),
  slug: z.string(),
});

// Insert schemas for forms
export const insertCategorySchema = categorySchema.omit({ id: true, toolCount: true });
export const updateCategorySchema = categorySchema.partial().required({ id: true });

export const insertToolSchema = toolSchema.omit({ id: true });
export const updateToolSchema = toolSchema.partial().required({ id: true });

export type Tool = z.infer<typeof toolSchema>;
export type Category = z.infer<typeof categorySchema>;
export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type UpdateCategory = z.infer<typeof updateCategorySchema>;
export type InsertTool = z.infer<typeof insertToolSchema>;
export type UpdateTool = z.infer<typeof updateToolSchema>;
