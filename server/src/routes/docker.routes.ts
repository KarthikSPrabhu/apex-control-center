import { Router } from 'express';
import { getContainers, updateContainer } from '../controllers/docker.controller.js';

const router = Router();

router.get('/', getContainers);
router.post('/:id/action', updateContainer);

export default router;
