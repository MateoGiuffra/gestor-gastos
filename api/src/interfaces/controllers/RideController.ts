import { Request, Response } from 'express';
import { EmailRideService } from '../../services/EmailRideService';
import { TransactionService } from '../../services/TransactionService';
import { TransactionRepository } from '../../domain/TransactionRepository';
import { AccountRepository } from '../../domain/AccountRepository';
import { asyncHandler } from '../../lib/asyncHandler';
import { BadRequestException } from '../../domain/exceptions/HttpExceptions';

export class RideController {
  constructor(
    private emailRideService: EmailRideService,
    private transactionService: TransactionService,
    private transactionRepository: TransactionRepository,
    private accountRepository: AccountRepository,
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

  public importRides = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const { accountId: rawAccountId, from: rawFrom, to: rawTo } = req.body;

    const to = rawTo ? new Date(rawTo as string) : new Date();
    const from = rawFrom ? new Date(rawFrom as string) : new Date(to.getTime() - 24 * 60 * 60 * 1000);

    if (isNaN(from.getTime()) || isNaN(to.getTime())) {
      throw new BadRequestException('Invalid date format. Use ISO 8601 (e.g. 2026-05-23T00:00:00.000Z)');
    }
    if (from >= to) {
      throw new BadRequestException('"from" must be before "to"');
    }

    let accountId = rawAccountId as string | undefined;
    if (!accountId) {
      const mainAccount = await this.accountRepository.findMainAccountByUserId(user.id);
      if (!mainAccount) {
        throw new BadRequestException('No main account found and no accountId provided');
      }
      accountId = mainAccount.id;
    }

    const rides = await this.emailRideService.fetchRides({ limit: 50, from, to });
    const CATEGORY_ID = '00000001-0000-4000-8000-00000000000a';

    const results: Array<{ id: string; status: 'created' | 'skipped'; transactionId?: string }> = [];

    for (const ride of rides) {
      const existing = await this.transactionRepository.findByExternalId(ride.id);
      if (existing) {
        results.push({ id: ride.id, status: 'skipped', transactionId: existing.id });
        continue;
      }

      const tx = await this.transactionService.createTransaction(user.id, {
        amount: ride.amount,
        type: 'EXPENSE',
        categoryId: CATEGORY_ID,
        accountId,
        date: ride.date,
        description: ride.description,
        tags: [ride.sender],
        externalId: ride.id,
      });

      results.push({ id: ride.id, status: 'created', transactionId: tx.id });
    }

    return res.json({
      created: results.filter(r => r.status === 'created').length,
      skipped: results.filter(r => r.status === 'skipped').length,
      transactions: results,
    });
  });
}