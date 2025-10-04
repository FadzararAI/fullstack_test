import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../../domain/services/AuthService';

export interface AuthRequest extends Request {
  userId?: number;
}

export const authMiddleware = (authService: AuthService) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const token = req.cookies.token || req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
      const userId = authService.verifyToken(token);
      req.userId = userId;
      next();
    } catch (error) {
      return res.status(401).json({ error: 'Invalid token' });
    }
  };
};
