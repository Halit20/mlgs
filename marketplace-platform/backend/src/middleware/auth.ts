import { Request, Response, NextFunction } from 'express';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: 'BUYER' | 'SELLER' | 'ADMIN';
  };
}

export function authorizeJWT(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ success: false, error: 'Unauthorized. No credential token found.' });
    return;
  }

  // Token check will occur here in next phase
  req.user = {
    id: 'user_mock_uuid',
    role: 'SELLER' // Simulated default
  };
  next();
}

export function requireRole(roles: ('BUYER' | 'SELLER' | 'ADMIN')[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403).json({ success: false, error: 'Access forbidden. Privilege role parameters unsatisfied.' });
      return;
    }
    next();
  };
}
