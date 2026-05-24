import { Request, Response, NextFunction } from 'express';
import { EmailRideService } from '../../services/EmailRideService';
import { TransactionService } from '../../services/TransactionService';
import { HTTP_STATUS } from '../../constants/errorCodes';
import { RESPONSE_STATUS } from '../../constants/auth';

export class RideController {
  constructor(
    private emailRideService: EmailRideService,
    private transactionService: TransactionService,
  ) {}

  public fetchRides = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      const limit = parseInt(req.query.limit as string) || 10;

      const from = req.query.from ? new Date(req.query.from as string) : undefined;
      const to = req.query.to ? new Date(req.query.to as string) : undefined;

      if (from && to) {
        if (isNaN(from.getTime()) || isNaN(to.getTime())) {
          return res.status(HTTP_STATUS.BAD_REQUEST).json({
            status: RESPONSE_STATUS.ERROR,
            message: 'Invalid date format. Use ISO 8601 (e.g. 2026-05-23T00:00:00.000Z)',
          });
        }
        if (from >= to) {
          return res.status(HTTP_STATUS.BAD_REQUEST).json({
            status: RESPONSE_STATUS.ERROR,
            message: '"from" must be before "to"',
          });
        }
        const diffMs = to.getTime() - from.getTime();
        const maxMs = 62 * 24 * 60 * 60 * 1000;
        if (diffMs > maxMs) {
          return res.status(HTTP_STATUS.BAD_REQUEST).json({
            status: RESPONSE_STATUS.ERROR,
            message: 'Date range cannot exceed 2 months',
          });
        }
      }

      const rides = await this.emailRideService.fetchRides({ limit, from, to });

      return res.status(HTTP_STATUS.OK).json({
        status: RESPONSE_STATUS.SUCCESS,
        data: rides,
      });
    } catch (error: any) {
      if (error.message?.includes('IMAP')) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          status: RESPONSE_STATUS.ERROR,
          message: error.message,
        });
      }
      next(error);
    }
  };

  public createAllRides = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      const { accountId } = req.body;

      if (!accountId) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          status: RESPONSE_STATUS.ERROR,
          message: 'accountId is required',
        });
      }

      const rides = await this.emailRideService.fetchRides({ limit: 50 });
      const CATEGORY_ID = '00000001-0000-4000-8000-00000000000a';
      const created: Array<{ id: string; amount: number; date: string; description: string }> = [];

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

      return res.status(HTTP_STATUS.OK).json({
        status: RESPONSE_STATUS.SUCCESS,
        data: { created: created.length, transactions: created },
      });
    } catch (error) {
      next(error);
    }
  };
}
