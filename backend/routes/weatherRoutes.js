import express from 'express';

const router = express.Router();

// GET /api/weather
router.get('/', (req, res) => {
  const { location = 'Pasuruan, Jawa Timur' } = req.query;
  res.json({
    success: true,
    data: {
      location,
      temp: 24,
      condition: 'Cerah Berawan',
      humidity: 74,
      windSpeed: '12 km/h',
      rainForecast: 'Peluang Hujan 15% sore ini',
      uvIndex: 'Sedang (4)'
    }
  });
});

export default router;
