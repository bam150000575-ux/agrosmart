import { Request, Response, NextFunction } from 'express';
import { sendResponse } from '../utils/response.js';

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled Application Error:', err);
  sendResponse(res, 500, false, err.message || 'Internal Server Error');
};
