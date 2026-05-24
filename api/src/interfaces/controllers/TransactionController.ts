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

  public getLatestDate = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const latestDate = await this.transactionService.getLatestDate(user.id);
    return res.json({ latestDate });
  });
}
