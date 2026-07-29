import { Router } from 'express';
import multer from 'multer';
import { analyzeLand, scanLeaf, getCrops, getHistory } from '../controllers/aiController.js';
import { authenticateJWT } from '../middlewares/authMiddleware.js';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/analyze-land', analyzeLand);
router.post('/scan-leaf', upload.single('image'), scanLeaf);
router.get('/crops', getCrops);
router.get('/history', authenticateJWT, getHistory);

export default router;
