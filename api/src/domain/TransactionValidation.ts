import { z } from "zod";

/**
 * Base fields for transaction validation.
 */
export const TransactionFieldsSchema = z.object({
  amount: z.number().positive("Amount must be greater than 0").max(999999999.99, "Amount too high"),
  type: z.enum(["EXPENSE", "INCOME"]),
  categoryId: z.string().uuid("Category is required"),
  accountId: z.string().uuid("Account is required"),
  date: z.string().or(z.date()),
  description: z.string().max(2000, "Comment too long").optional(),
  tags: z.array(z.string()).optional(),
});

/**
 * Schema for creating a transaction.
 */
export const CreateTransactionSchema = z.object({
  body: TransactionFieldsSchema,
});

export type CreateTransactionInput = z.infer<typeof TransactionFieldsSchema>;
