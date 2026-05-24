import { Request, Response } from "express";
import { AuthService } from "../../services/AuthService";
import { UnauthorizedException } from "../../domain/exceptions/HttpExceptions";
import { asyncHandler } from "../../lib/asyncHandler";
import {
  AUTH_COOKIE_NAME,
  COOKIE_OPTIONS,
} from "../../constants/auth";

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  public register = asyncHandler(async (req: Request, res: Response) => {
    const { user, token } = await this.authService.register(req.body);

    res.cookie(AUTH_COOKIE_NAME, token, COOKIE_OPTIONS);

    return res.status(201).json(user.toJSON());
  });

  public login = asyncHandler(async (req: Request, res: Response) => {
    const { user, token } = await this.authService.login(req.body);

    res.cookie(AUTH_COOKIE_NAME, token, COOKIE_OPTIONS);

    return res.json(user.toJSON());
  });

  public me = asyncHandler(async (req: Request, res: Response) => {
    const user = (req as any).user;
    if (!user) {
      throw new UnauthorizedException();
    }
    return res.json(user.toJSON());
  });

  public logout = asyncHandler(async (_req: Request, res: Response) => {
    res.clearCookie(AUTH_COOKIE_NAME);
    return res.json({ message: "Logged out successfully" });
  });
}
