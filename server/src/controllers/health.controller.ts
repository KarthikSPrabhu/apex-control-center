import { Request, Response, NextFunction } from 'express';
import { ApiResponse, HealthResponse } from '@apex/shared';

const serverStartTime = Date.now();

export const getHealth = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const uptime = Math.floor((Date.now() - serverStartTime) / 1000);
    const response: ApiResponse<HealthResponse> = {
      success: true,
      data: {
        status: 'healthy',
        uptime,
        timestamp: new Date().toISOString(),
      },
      timestamp: new Date().toISOString(),
    };
    res.json(response);
  } catch (error) {
    next(error);
  }
};
