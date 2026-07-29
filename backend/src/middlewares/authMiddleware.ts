import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { ENV } from '../config/env.js';
import { sendResponse } from '../utils/response.js';

export interface AuthenticatedRequest extends Request {
  user?: any;
}

export const authenticateJWT = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];

    jwt.verify(token, ENV.JWT_SECRET, (err, user) => {
      if (err) {
        return sendResponse(res, 403, false, 'Forbidden: Invalid or expired authentication token');
      }
      req.user = user;
      next();
    });
  } else {
    sendResponse(res, 401, false, 'Unauthorized: Access token is missing');
  }
};
