import { Router } from 'express';
import { metricController } from '../controllers/metric.controller.js';

const router = Router();

router.post('/', metricController.create);
router.get('/realtime/:nodeId', metricController.getRealtimeByNode);
router.get('/logs/all', metricController.getLogs);

export default router;
