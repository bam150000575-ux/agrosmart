import { Router } from 'express';
import { getStats, getAnalytics, getPlots } from '../controllers/dashboardController.js';

const router = Router();

router.get('/stats', getStats);
router.get('/analytics', getAnalytics);
router.get('/plots', getPlots);

export default router;
