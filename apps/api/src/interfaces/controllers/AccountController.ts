import { Request, Response, NextFunction } from "express";
import { AccountService } from "../../services/AccountService";
import { HTTP_STATUS } from "../../constants/errorCodes";
import { RESPONSE_STATUS } from "../../constants/auth";

export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  public getAccounts = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      const accounts = await this.accountService.getAccounts(user.id);
      return res.status(HTTP_STATUS.OK).json({
        status: RESPONSE_STATUS.SUCCESS,
        data: accounts,
      });
    } catch (error) {
      next(error);
    }
  };

  public createAccount = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      const { name, type, initialBalance } = req.body;
      const account = await this.accountService.createAccount(user.id, {
        name,
        type,
        initialBalance: initialBalance ? Number(initialBalance) : undefined,
      });
      return res.status(HTTP_STATUS.CREATED).json({
        status: RESPONSE_STATUS.SUCCESS,
        data: account,
      });
    } catch (error) {
      next(error);
    }
  };

  public deleteAccount = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      const { id } = req.params;
      await this.accountService.deleteAccount(user.id, id);
      return res.status(HTTP_STATUS.OK).json({
        status: RESPONSE_STATUS.SUCCESS,
        message: "Cuenta eliminada correctamente",
      });
    } catch (error) {
      next(error);
    }
  };
}
