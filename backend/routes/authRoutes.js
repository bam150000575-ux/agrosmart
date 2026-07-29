import express from 'express';

const router = express.Router();

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  res.json({
    success: true,
    data: {
      token: 'jwt_token_agrosmart_sample_9921',
      user: {
        uid: 'usr_farmer_9921',
        displayName: 'Mateo Rodriguez',
        email: email || 'mateo.rodriguez@agrosmart.id',
        role: 'Petani Pro (Kelompok Tani Tani Makmur)',
        location: 'Kabupaten Pasuruan, Jawa Timur',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        tier: 'Pro Farmer'
      }
    }
  });
});

export default router;
