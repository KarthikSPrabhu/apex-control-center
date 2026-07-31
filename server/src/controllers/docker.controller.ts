import { Request, Response, NextFunction } from 'express';
import { dockerService } from '../services/docker.service.js';
import { ApiResponse, DockerContainer } from '@apex/shared';

export const getContainers = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const list = await dockerService.getContainers();
    const response: ApiResponse<DockerContainer[]> = {
      success: true,
      data: list,
      timestamp: new Date().toISOString(),
    };
    res.json(response);
  } catch (error) {
    next(error);
  }
};

export const updateContainer = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;
    const { action } = req.body;

    if (!action || !['start', 'stop', 'restart'].includes(action)) {
      res.status(400).json({
        success: false,
        error: 'Invalid container action, must be start, stop, or restart',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    const updated = await dockerService.updateContainerState(id, action);
    if (!updated) {
      res.status(404).json({
        success: false,
        error: 'Container not found',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    const response: ApiResponse<DockerContainer> = {
      success: true,
      data: updated,
      timestamp: new Date().toISOString(),
    };
    res.json(response);
  } catch (error) {
    next(error);
  }
};
