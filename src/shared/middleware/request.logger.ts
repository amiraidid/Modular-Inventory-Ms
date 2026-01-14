import { Request, Response, NextFunction } from 'express';
import { v4 as uuid } from 'uuid';
import logger from '../logger/logger';
import { runWithContext, setContextValue } from '../logger/context';

declare global {
  namespace Express {
    interface Request {
      requestId: string;
    }
  }
}

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const requestId = uuid();
  const userId = (req as any).user?.sub;
  req.requestId = requestId;
  const start = Date.now();

  runWithContext({ requestId, userId }, () => {
    logger.info(`Incoming request`, {
      method: req.method,
      url: req.originalUrl,
    });

    // In case auth middleware sets user later, update context on the fly
    if (!userId && (req as any).user?.sub) {
      setContextValue('userId', (req as any).user.sub);
    }

    res.on('finish', () => {
      const durationMs = Date.now() - start;
      logger.info(`Request completed`, {
        statusCode: res.statusCode,
        durationMs,
      });
    });

    next();
  });
}
