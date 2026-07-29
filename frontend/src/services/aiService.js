import axiosClient from '../api/axiosClient';

export async function analyzeSoilAndCrop(input) {
  const response = await axiosClient.post('/ai/analyze-land', input);
  return response.data;
}

export async function scanLeafImage(formData) {
  const response = await axiosClient.post('/ai/scan-leaf', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
}

export async function fetchAnalysisHistory() {
  const response = await axiosClient.get('/ai/history');
  return response.data;
}

export default {
  analyzeSoilAndCrop,
  scanLeafImage,
  fetchAnalysisHistory
};
