import { Request, Response, NextFunction } from "express";
import { AppException } from "../../domain/exceptions/AppException";
import { logger } from "../../lib/logger";

export const errorMiddleware = (
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof AppException) {
    return res.status(err.statusCode).json(err.toJSON());
  }

  logger.error({
    message: err.message,
    stack: process.env.NODE_ENV !== "production" ? err.stack : undefined,
    path: req.path,
    method: req.method,
  }, "Unhandled error");

  const isProduction = process.env.NODE_ENV === "production";
  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    status: "error",
    errorCode: "INTERNAL_SERVER_ERROR",
    message: isProduction ? "Internal Server Error" : err.message || "An unexpected error occurred",
    timestamp: new Date().toISOString(),
  });
};
