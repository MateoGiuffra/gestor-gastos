import { Request, Response } from 'express';
import { EmailRideService } from '../../services/EmailRideService';
import { TransactionService } from '../../services/TransactionService';
import { asyncHandler } from '../../lib/asyncHandler';
import { BadRequestException } from '../../domain/exceptions/HttpExceptions';

export class RideController {
  constructor(
    private emailRideService: EmailRideService,
    private transactionService: TransactionService,
  ) {}

  public fetchRides = asyncHandler(async (req: Request, res: Response) => {
    const limit = parseInt(req.query.limit as string) || 10;

    const from = req.query.from ? new Date(req.query.from as string) : undefined;
    const to = req.query.to ? new Date(req.query.to as string) : undefined;

    if (from && to) {
      if (isNaN(from.getTime()) || isNaN(to.getTime())) {
        throw new BadRequestException('Invalid date format. Use ISO 8601 (e.g. 2026-05-23T00:00:00.000Z)');
      }
      if (from >= to) {
        throw new BadRequestException('"from" must be before "to"');
      }
      const diffMs = to.getTime() - from.getTime();
      const maxMs = 62 * 24 * 60 * 60 * 1000;
      if (diffMs > maxMs) {
        throw new BadRequestException('Date range cannot exceed 2 months');
      }
    }

    const rides = await this.emailRideService.fetchRides({ limit, from, to });

    return res.json(rides);
  });

  public createAllRides = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const { accountId } = req.body;

    if (!accountId) {
      throw new BadRequestException('accountId is required');
    }

    const rides = await this.emailRideService.fetchRides({ limit: 50 });
    const CATEGORY_ID = '00000001-0000-4000-8000-00000000000a';
    const created: Array<{ id: string; amount: number; date: Date; description: string }> = [];

    for (const ride of rides) {
      const tx = await this.transactionService.createTransaction(user.id, {
        amount: ride.amount,
        type: 'EXPENSE',
        categoryId: CATEGORY_ID,
        accountId,
        date: ride.date,
        description: ride.description,
        tags: [ride.sender],
      });
      created.push({
        id: tx.id,
        amount: ride.amount,
        date: tx.date,
        description: ride.description,
      });
    }

    return res.json({ created: created.length, transactions: created });
  });
}
