import { Request, Response, NextFunction } from 'express';
import { systemService } from '../services/system.service.js';
import { ApiResponse, SystemInfo } from '@apex/shared';

export const getSystemInfo = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const info = await systemService.getSystemInfo();
    const response: ApiResponse<SystemInfo> = {
      success: true,
      data: info,
      timestamp: new Date().toISOString(),
    };
    res.json(response);
  } catch (error) {
    next(error);
  }
};
