import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger.js';
import { ApiResponse } from '@apex/shared';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction,
) => {
  logger.error(`Error in route ${req.method} ${req.url}`, err);

  const response: ApiResponse<never> = {
    success: false,
    error: err.message || 'Internal Server Error',
    timestamp: new Date().toISOString(),
  };

  res.status(res.statusCode === 200 ? 500 : res.statusCode).json(response);
};
