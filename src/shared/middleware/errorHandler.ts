import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors";
import logger from "../logger/logger";

export function errorMiddleware(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
) {
  // Known, expected errors
  if (err instanceof AppError) {
    logger.warn("Handled AppError", {
      requestId: (req as any).requestId,
      code: err.code,
      status: err.status,
      message: err.message,
    });
    return res.status(err.status).json({
      error: {
        code: err.code,
        message: err.message,
      },
    });
  }

  // Unknown / programmer errors
  logger.error("Unhandled error", {
    requestId: (req as any).requestId,
    error: err instanceof Error ? err.message : String(err),
    stack: err instanceof Error ? err.stack : undefined,
  });

  return res.status(500).json({
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "Something went wrong",
    },
  });
}
