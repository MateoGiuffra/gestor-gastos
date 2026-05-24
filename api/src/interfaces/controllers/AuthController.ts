import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AuthService } from "../../services/AuthService";
import { UnauthorizedException } from "../../domain/exceptions/HttpExceptions";
import {
  AUTH_COOKIE_NAME,
  COOKIE_OPTIONS,
  JWT_EXPIRATION,
  RESPONSE_STATUS,
} from "../../constants/auth";
import { HTTP_STATUS } from "../../constants/errorCodes";

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * Handles user registration.
   */
  public register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await this.authService.register(req.body);

      // Automatically log in after registration
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        process.env.JWT_SECRET!,
        { expiresIn: JWT_EXPIRATION }
      );

      res.cookie(AUTH_COOKIE_NAME, token, COOKIE_OPTIONS);

      return res.status(HTTP_STATUS.CREATED).json({
        status: RESPONSE_STATUS.SUCCESS,
        data: user.toJSON(),
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Handles user login.
   */
  public login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await this.authService.login(req.body);

      const token = jwt.sign(
        { userId: user.id, email: user.email },
        process.env.JWT_SECRET!,
        { expiresIn: JWT_EXPIRATION }
      );

      res.cookie(AUTH_COOKIE_NAME, token, COOKIE_OPTIONS);

      return res.status(HTTP_STATUS.OK).json({
        status: RESPONSE_STATUS.SUCCESS,
        data: user.toJSON(),
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Returns the currently authenticated user's profile.
   */
  public me = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;
      if (!user) {
        throw new UnauthorizedException();
      }

      return res.status(HTTP_STATUS.OK).json({
        status: RESPONSE_STATUS.SUCCESS,
        data: user.toJSON(),
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Logs out the user by clearing the auth_token cookie.
   */
  public logout = async (_req: Request, res: Response) => {
    res.clearCookie(AUTH_COOKIE_NAME);
    return res.status(HTTP_STATUS.OK).json({
      status: RESPONSE_STATUS.SUCCESS,
      message: "Logged out successfully",
    });
  };
}
