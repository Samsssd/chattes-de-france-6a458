import { z } from "zod";

export const catInsertSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  description: z.string().optional(),
  image_url: z.string().min(1, "La photo est requise"),
});

export type CatInsert = z.infer<typeof catInsertSchema>;
