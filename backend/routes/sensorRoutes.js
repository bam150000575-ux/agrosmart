import express from 'express';

const router = express.Router();

const SENSORS = [
  { id: 'sns-01', name: 'Sensor pH & EC Lahan Utara', type: 'Soil Sensor', status: 'Online', battery: 94, lastReading: 'pH 6.8' },
  { id: 'sns-02', name: 'Stasiun Weather & Kelembapan', type: 'Weather Station', status: 'Online', battery: 88, lastReading: '74% RH' },
  { id: 'sns-03', name: 'Irigasi Otomatis Valve #2', type: 'Smart Valve', status: 'Standby', battery: 100, lastReading: 'Closed' }
];

// GET /api/sensors
router.get('/', (req, res) => {
  res.json({ success: true, data: SENSORS });
});

export default router;
