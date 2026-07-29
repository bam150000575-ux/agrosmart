import { Request, Response } from 'express';
import { calculateLandDiagnosis, diagnoseLeafImageWithAI, getAnalysisHistory, CROP_DATABASE } from '../services/aiService.js';
import { sendResponse } from '../utils/response.js';
import { AuthenticatedRequest } from '../middlewares/authMiddleware.js';

export const analyzeLand = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { ph, humidity, temperature, targetCrop, plotId } = req.body;
    const userId = req.user?.userId;

    const result = await calculateLandDiagnosis({
      ph: parseFloat(ph || 6.5),
      humidity: parseInt(humidity || 74),
      temperature: parseInt(temperature || 26),
      targetCrop: targetCrop || 'padi',
      userId,
      plotId
    });

    sendResponse(res, 200, true, 'Analisis lahan berhasil dihitung.', result);
  } catch (error: any) {
    sendResponse(res, 500, false, error.message);
  }
};

export const scanLeaf = async (req: Request, res: Response) => {
  try {
    const diagnosis = await diagnoseLeafImageWithAI(req.file?.buffer);
    sendResponse(res, 200, true, 'Deteksi penyakit daun AI selesai.', diagnosis);
  } catch (error: any) {
    sendResponse(res, 500, false, error.message);
  }
};

export const getCrops = async (req: Request, res: Response) => {
  sendResponse(res, 200, true, 'Katalog komoditas berhasil dimuat.', CROP_DATABASE);
};

export const getHistory = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.userId || 'usr_farmer_9921';
    const history = await getAnalysisHistory(userId);
    sendResponse(res, 200, true, 'Riwayat pemeriksaan lahan berhasil dimuat.', history);
  } catch (error: any) {
    sendResponse(res, 500, false, error.message);
  }
};
