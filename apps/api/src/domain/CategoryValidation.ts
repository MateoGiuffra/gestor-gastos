import { z } from "zod";

export const CreateCategorySchema = z.object({
  name: z.string().min(1, "Name is required").max(50),
  type: z.enum(["EXPENSE", "INCOME"]),
  icon: z.string().optional(),
  color: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, "Invalid color format").optional(),
});

export const UpdateCategorySchema = CreateCategorySchema.partial();

export type CreateCategoryInput = z.infer<typeof CreateCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof UpdateCategorySchema>;
