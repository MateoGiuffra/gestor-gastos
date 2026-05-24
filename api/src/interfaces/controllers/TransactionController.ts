import { Request, Response } from "express";
import { TransactionService } from "../../services/TransactionService";
import { asyncHandler } from "../../lib/asyncHandler";
import { BadRequestException } from "../../domain/exceptions/HttpExceptions";

export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  public createTransaction = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const transaction = await this.transactionService.createTransaction(user.id, req.body);
    return res.status(201).json(transaction);
  });

  public getTransactions = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const { startDate, endDate, type } = req.query;

    if (!startDate || !endDate) {
      throw new BadRequestException("startDate and endDate are required");
    }

    const transactions = await this.transactionService.getTransactions({
      userId: user.id,
      startDate: new Date(startDate as string),
      endDate: new Date(endDate as string),
      type: type as 'EXPENSE' | 'INCOME' | undefined,
    });

    return res.json(transactions);
  });

  public searchTransactions = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const { startDate, endDate, type, categoryId, tag, search, page = '1', limit = '20', sortField, sortOrder } = req.query;

    const result = await this.transactionService.getTransactionsPaginated({
      userId: user.id,
      startDate: startDate ? new Date(startDate as string) : undefined,
      endDate: endDate ? new Date(endDate as string) : undefined,
      type: type as 'EXPENSE' | 'INCOME' | undefined,
      categoryId: categoryId as string | undefined,
      tag: tag as string | undefined,
      search: search as string | undefined,
      page: Math.max(1, parseInt(page as string, 10) || 1),
      limit: Math.min(100, Math.max(1, parseInt(limit as string, 10) || 20)),
      sortField: sortField as 'date' | 'amount' | undefined,
      sortOrder: sortOrder as 'asc' | 'desc' | undefined,
    });

    return res.json(result);
  });

  public getLatestDate = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const latestDate = await this.transactionService.getLatestDate(user.id);
    return res.json({ latestDate });
  });
}
