import { Router } from 'express';
import { dashboardController } from '../controllers/dashboard.controller.js';

const router = Router();

router.get('/kpis', dashboardController.getKpis);
router.get('/status-distribution', dashboardController.getStatusDistribution);
router.get('/generation-history', dashboardController.getGenerationHistory);

export default router;
