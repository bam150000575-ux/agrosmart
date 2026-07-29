import express from 'express';
import multer from 'multer';
import { calculateLandDiagnosis, diagnoseLeafImageWithAI, CROP_DATABASE } from '../services/geminiService.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/ai/analyze-land
router.post('/analyze-land', async (req, res) => {
  try {
    const inputData = req.body;
    const result = await calculateLandDiagnosis(inputData);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/ai/scan-leaf
router.post('/scan-leaf', upload.single('image'), async (req, res) => {
  try {
    const diagnosis = await diagnoseLeafImageWithAI(req.file?.buffer);
    res.json({ success: true, data: diagnosis });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/ai/crops
router.get('/crops', (req, res) => {
  res.json({ success: true, data: CROP_DATABASE });
});

export default router;
