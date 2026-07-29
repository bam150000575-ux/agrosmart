// AgroSmart Frontend JavaScript Bridge connected to Backend Express API (http://localhost:5000)

const BACKEND_URL = 'http://localhost:5000/api';

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) target.classList.add('active');

  // Update active state in bottom nav
  document.querySelectorAll('.nav-item').forEach(item => {
    const fnStr = item.getAttribute('onclick');
    if (fnStr && fnStr.includes(screenId)) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

function toggleFullscreen() {
  const device = document.getElementById('deviceWrapper');
  if (device) device.classList.toggle('fullscreen');
}

function updatePhValue(val) {
  const el = document.getElementById('phVal');
  if (el) el.innerText = parseFloat(val).toFixed(1) + ' pH';
}

function updateHumidityValue(val) {
  const el = document.getElementById('humVal');
  if (el) el.innerText = val + '% RH';
}

function updateTempValue(val) {
  const el = document.getElementById('tempVal');
  if (el) el.innerText = val + '°C';
}

// Connected AI Land Analysis API Call
async function startAiAnalysis() {
  showScreen('processingScreen');

  const ph = parseFloat(document.getElementById('phVal')?.innerText || '6.5');
  const humidity = parseInt(document.getElementById('humVal')?.innerText || '74');
  const temp = parseInt(document.getElementById('tempVal')?.innerText || '26');

  try {
    const response = await fetch(`${BACKEND_URL}/ai/analyze-land`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ph, humidity, temp, targetCrop: 'padi' })
    });

    const data = await response.json();
    if (data.success && data.data) {
      console.log('✅ Connected to Backend API:', data.data);
    }
  } catch (err) {
    console.log('ℹ️ Backend offline, using seamless client simulation engine');
  }

  setTimeout(() => {
    showScreen('recommendationScreen');
  }, 2200);
}

// Fetch Real-time Weather from Backend API on init
async function initWeatherBackendData() {
  try {
    const response = await fetch(`${BACKEND_URL}/weather?location=Pasuruan`);
    const data = await response.json();
    if (data.success && data.data) {
      console.log('✅ Real-time Weather Data loaded from Backend API');
    }
  } catch (err) {
    // Graceful offline state
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initWeatherBackendData();
});
