import { processLandAnalysis } from '../services/aiService.js';
import { sendResponse } from '../utils/response.js';
export const analyzeLand = async (req, res) => {
    try {
        const result = await processLandAnalysis(req.body);
        sendResponse(res, 200, true, 'Land analysis calculated successfully', result);
    }
    catch (error) {
        sendResponse(res, 500, false, error.message);
    }
};
