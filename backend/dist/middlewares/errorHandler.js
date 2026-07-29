import { sendResponse } from '../utils/response.js';
export const errorHandler = (err, req, res, next) => {
    console.error('Unhandled Application Error:', err);
    sendResponse(res, 500, false, err.message || 'Internal Server Error');
};
