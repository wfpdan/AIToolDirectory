import { z } from "zod";

export const toolSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  category: z.string(),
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

export type Tool = z.infer<typeof toolSchema>;
export type Category = z.infer<typeof categorySchema>;
