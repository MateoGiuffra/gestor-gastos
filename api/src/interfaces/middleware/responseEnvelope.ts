import { Request, Response, NextFunction } from 'express';

export const responseEnvelope = (_req: Request, res: Response, next: NextFunction) => {
  const originalJson = res.json.bind(res);
  res.json = function (body: unknown) {
    if (body && typeof body === 'object' && !('status' in (body as Record<string, unknown>))) {
      return originalJson({
        status: 'success',
        data: body,
        timestamp: new Date().toISOString(),
      });
    }
    return originalJson(body);
  };
  next();
};
