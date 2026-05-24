import { Request, Response } from "express";
import { AccountService } from "../../services/AccountService";
import { asyncHandler } from "../../lib/asyncHandler";

export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  public getAccounts = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const accounts = await this.accountService.getAccounts(user.id);
    return res.json(accounts);
  });

  public createAccount = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const { name, type, initialBalance } = req.body;
    const account = await this.accountService.createAccount(user.id, {
      name,
      type,
      initialBalance: initialBalance ? Number(initialBalance) : undefined,
    });
    return res.status(201).json(account);
  });

  public deleteAccount = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    const { id } = req.params;
    await this.accountService.deleteAccount(user.id, id);
    return res.json({ message: "Cuenta eliminada correctamente" });
  });
}
