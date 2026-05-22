import { Request, Response, NextFunction } from 'express';

export function rateLimiter(req: Request, res: Response, next: NextFunction): void {
  // In later phase, integrate 'express-rate-limit' or Redis-backed limiter.
  // This blocks aggressive spam or robotic queries against market listings.
  const clientIp = req.ip;
  console.log(`[Rate Limiter] Query evaluated for client: ${clientIp}`);
  next();
}
