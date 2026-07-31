import { Request, Response, NextFunction } from 'express';
import { servicesService } from '../services/services.service.js';
import { ApiResponse, ServiceInfo } from '@apex/shared';

export const getServices = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const list = await servicesService.getServices();
    const response: ApiResponse<ServiceInfo[]> = {
      success: true,
      data: list,
      timestamp: new Date().toISOString(),
    };
    res.json(response);
  } catch (error) {
    next(error);
  }
};

export const updateServiceStatus = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !['online', 'offline', 'error'].includes(status)) {
      res.status(400).json({
        success: false,
        error: 'Invalid service status value',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    const updated = await servicesService.updateServiceStatus(id, status);
    if (!updated) {
      res.status(404).json({
        success: false,
        error: 'Service not found',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    const response: ApiResponse<ServiceInfo> = {
      success: true,
      data: updated,
      timestamp: new Date().toISOString(),
    };
    res.json(response);
  } catch (error) {
    next(error);
  }
};
