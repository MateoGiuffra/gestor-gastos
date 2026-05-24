import { z } from "zod";

/**
 * Base fields for category validation.

 * This is used for type inference and to build the request schemas.
 */
export const CategoryFieldsSchema = z.object({
  name: z.string().min(1, "Name is required").max(50),
  type: z.enum(["EXPENSE", "INCOME"]),
  icon: z.string().optional(),
  color: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, "Invalid color format").optional(),
});

/**
 * Schema for creating a category.
 * Wrapped in 'body' to match validateRequest middleware.
 */
export const CreateCategorySchema = z.object({
  body: CategoryFieldsSchema,
});

/**
 * Schema for updating a category.
 * Wrapped in 'body' to match validateRequest middleware.
 */
export const UpdateCategorySchema = z.object({
  body: CategoryFieldsSchema.partial(),
});

export type CreateCategoryInput = z.infer<typeof CategoryFieldsSchema>;
export type UpdateCategoryInput = Partial<CreateCategoryInput>;

