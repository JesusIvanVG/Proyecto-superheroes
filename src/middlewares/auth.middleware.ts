import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// Extend Express Request interface to include user
declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

export const authenticateToken = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers['authorization'];
  // Token arrives as 'Bearer <token>'
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({ message: 'No token provided' });
    return;
  }

  const secret = process.env.JWT_SECRET || 'supersecret';

  jwt.verify(token, secret, (err, user) => {
    if (err) {
      res.status(401).json({ message: 'Invalid or expired token' });
      return;
    }
    req.user = user; // { id, role, ... }
    next();
  });
};
