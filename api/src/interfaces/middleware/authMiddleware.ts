import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { PrismaUserRepository } from "../../infra/repositories/PrismaUserRepository";
import { UnauthorizedException } from "../../domain/exceptions/HttpExceptions";

const userRepository = new PrismaUserRepository();

export const authMiddleware = async (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const cronSecret = req.headers['x-cron-secret'] as string | undefined;
  if (cronSecret && process.env.CRON_SECRET && cronSecret === process.env.CRON_SECRET) {
    const adminEmail = process.env.IMAP_USER;
    if (!adminEmail) {
      return next(new UnauthorizedException("IMAP_USER not configured for cron auth"));
    }
    const user = await userRepository.findByEmail(adminEmail);
    if (!user) {
      return next(new UnauthorizedException("Admin user not found for cron auth"));
    }
    (req as any).user = user;
    return next();
  }

  const token = req.cookies.auth_token;

  if (!token) {
    return next(new UnauthorizedException("No authentication token provided"));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
      userId: string;
      email: string;
    };

    const user = await userRepository.findById(decoded.userId);

    if (!user) {
      return next(new UnauthorizedException("User not found or session invalid"));
    }

    (req as any).user = user;
    next();
  } catch (error) {
    return next(new UnauthorizedException("Invalid or expired authentication token"));
  }
};
