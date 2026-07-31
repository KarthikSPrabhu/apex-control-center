import { Router } from 'express';
import { getServices, updateServiceStatus } from '../controllers/services.controller.js';

const router = Router();

router.get('/', getServices);
router.patch('/:id/status', updateServiceStatus);

export default router;
