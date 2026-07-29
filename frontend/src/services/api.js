// AgroSmart Frontend API Client Bridge to Backend Express Server (Port 5000)

const BASE_URL = 'http://localhost:5000/api';

export const fetchWeatherAPI = async (location = 'Pasuruan') => {
  try {
    const res = await fetch(`${BASE_URL}/weather?location=${encodeURIComponent(location)}`);
    const data = await res.json();
    return data.success ? data.data : null;
  } catch (err) {
    console.warn('Backend weather API unavailable, using local fallback', err);
    return null;
  }
};

export const fetchSensorsAPI = async () => {
  try {
    const res = await fetch(`${BASE_URL}/sensors`);
    const data = await res.json();
    return data.success ? data.data : [];
  } catch (err) {
    console.warn('Backend sensor API unavailable', err);
    return [];
  }
};

export const analyzeLandAPI = async (inputData) => {
  try {
    const res = await fetch(`${BASE_URL}/ai/analyze-land`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inputData)
    });
    const data = await res.json();
    return data.success ? data.data : null;
  } catch (err) {
    console.warn('Backend AI API fallback trigger', err);
    return null;
  }
};
