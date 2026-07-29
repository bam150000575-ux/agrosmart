import { Router } from 'express';
import { analyzeLand } from '../controllers/aiController.js';
const router = Router();
router.post('/analyze-land', analyzeLand);
export default router;
