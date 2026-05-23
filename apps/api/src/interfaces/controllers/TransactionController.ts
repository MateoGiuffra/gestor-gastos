import { Request, Response, NextFunction } from "express";
import { TransactionService } from "../../services/TransactionService";
import { HTTP_STATUS } from "../../constants/errorCodes";
import { RESPONSE_STATUS } from "../../constants/auth";

export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  public createTransaction = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      const transaction = await this.transactionService.createTransaction(user.id, req.body);

      return res.status(HTTP_STATUS.CREATED).json({
        status: RESPONSE_STATUS.SUCCESS,
        data: transaction,
      });
    } catch (error) {
      next(error);
    }
  };

  public getLatestDate = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      const latestDate = await this.transactionService.getLatestDate(user.id);

      return res.status(HTTP_STATUS.OK).json({
        status: RESPONSE_STATUS.SUCCESS,
        data: { latestDate },
      });
    } catch (error) {
      next(error);
    }
  };
}
