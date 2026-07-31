import { Router } from 'express';
import servicesRoutes from './services.routes.js';
import systemRoutes from './system.routes.js';
import dockerRoutes from './docker.routes.js';
import healthRoutes from './health.routes.js';

const router = Router();

router.use('/services', servicesRoutes);
router.use('/system', systemRoutes);
router.use('/docker', dockerRoutes);
router.use('/health', healthRoutes);

export default router;
