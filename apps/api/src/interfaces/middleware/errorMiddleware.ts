import { Request, Response, NextFunction } from "express";
import { AppException } from "../../domain/exceptions/AppException";
import { RESPONSE_STATUS } from "../../constants/auth";
import { ERROR_CODES, HTTP_STATUS } from "../../constants/errorCodes";

const NODE_ENV = {
  PRODUCTION: "production",
  DEVELOPMENT: "development",
} as const;

/**
 * Global error handling middleware.
 * Captures all exceptions and returns a structured JSON response.
 */
export const errorMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof AppException) {
    return res.status(err.statusCode).json(err.toJSON());
  }

  const isProduction = process.env.NODE_ENV === NODE_ENV.PRODUCTION;

  // Handle unexpected errors (Standard Error or others)
  console.error("[ERROR]", {
    message: err.message,
    stack: !isProduction ? err.stack : undefined,
    path: req.path,
    method: req.method,
    timestamp: new Date().toISOString(),
  });

  const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const message = err.message || "An unexpected error occurred";

  return res.status(statusCode).json({
    status: RESPONSE_STATUS.ERROR,
    errorCode: ERROR_CODES.INTERNAL_SERVER_ERROR,
    message: isProduction ? "Internal Server Error" : message,
    timestamp: new Date().toISOString(),
    path: req.path,
  });
};
