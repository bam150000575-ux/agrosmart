import axiosClient from '../api/axiosClient';

export interface AnalysisInput {
  ph: number;
  humidity: number;
  temperature: number;
  targetCrop: string;
}

export async function analyzeSoilAndCrop(input: AnalysisInput) {
  const response = await axiosClient.post('/ai/analyze-land', input);
  return response.data;
}

export async function scanLeafImage(formData: FormData) {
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
