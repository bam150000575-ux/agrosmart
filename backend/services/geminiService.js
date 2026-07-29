// AgroSmart Backend - Google Gemini AI Service Engine
import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY || 'demo_key';
const genAI = new GoogleGenerativeAI(apiKey);

export const CROP_DATABASE = {
  padi: {
    id: 'padi',
    name: 'Oryza sativa (Padi / Rice)',
    category: 'Pangan Utama',
    optimalPh: [6.0, 7.5],
    optimalTemp: [20, 32],
    waterRequirement: '800 - 1200 mm',
    sunlight: 'Sinar Matahari Penuh (6-8 jam/hari)',
    harvestDays: '110 - 120 Hari',
    image: 'https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&w=800&q=80',
    npkFormula: { n: 120, p: 60, k: 60 },
    plantingSteps: [
      { step: 1, title: 'Pengolahan Tanah & Penggenangan', desc: 'Bajak tanah kedalaman 20cm dan rendam air selama 7-10 hari hingga terbentuk lumpur halus.' },
      { step: 2, title: 'Penyemaian & Penanaman Bibit', desc: 'Semaikan benih unggul selama 18-20 hari. Tanam bibit dengan jarak 20x20 cm.' },
      { step: 3, title: 'Pemupukan Berimbang NPK', desc: 'Berikan Urea (N) dan NPK Phonska pada 10 HST dan 30 HST.' },
      { step: 4, title: 'Pengendalian Hama & Panen', desc: 'Monitor jamur pyricularia oryzae (Blas) dan lakukan panen saat 90% bulir menguning.' }
    ]
  },
  jagung: {
    id: 'jagung',
    name: 'Zea mays (Jagung Hibrida)',
    category: 'Palawija',
    optimalPh: [5.8, 7.0],
    optimalTemp: [22, 30],
    waterRequirement: '500 - 800 mm',
    sunlight: 'Sinar Matahari Langsung',
    harvestDays: '90 - 105 Hari',
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80',
    npkFormula: { n: 135, p: 45, k: 50 },
    plantingSteps: [
      { step: 1, title: 'Gemburkan Tanah', desc: 'Buat bedengan tinggi 25cm dengan drainase yang baik.' },
      { step: 2, title: 'Penanaman Benih', desc: 'Tanam 2 benih per lubang dengan kedalaman 3-5 cm.' },
      { step: 3, title: 'Pengairan & Pembumbunan', desc: 'Pengairan berkala tiap 7 hari dan lakukan pembumbunan pada umur 30 HST.' },
      { step: 4, title: 'Panen Tongkol Kering', desc: 'Panen saat klobot mengering kecokelatan dan timbul bintik hitam pada pangkal biji.' }
    ]
  },
  kale: {
    id: 'kale',
    name: 'Curly Leaf Kale (Sayuran Hijau)',
    category: 'Hortikultura Premium',
    optimalPh: [6.0, 7.5],
    optimalTemp: [15, 24],
    waterRequirement: '600 - 900 mm',
    sunlight: 'Suhu Sejuk / Partial Sun',
    harvestDays: '55 - 70 Hari',
    image: 'https://images.unsplash.com/photo-1524179091875-bf98a9a6ae57?auto=format&fit=crop&w=800&q=80',
    npkFormula: { n: 90, p: 40, k: 80 },
    plantingSteps: [
      { step: 1, title: 'Campuran Kompos Organik', desc: 'Campurkan tanah topsoil dengan kompos/kasgot rasio 2:1.' },
      { step: 2, title: 'Pindah Tanam Bibit', desc: 'Pindahkan bibit daun 4 lembar ke media tanam dengan jarak 30cm.' },
      { step: 3, title: 'Penyiraman & Nutrisi Daun', desc: 'Siram rutin pagi & sore. Berikan nutrisi organik cair kaya Nitrogen.' },
      { step: 4, title: 'Panen Daun Bertahap', desc: 'Petik daun bagian luar secara berkala untuk menjaga pertumbuhan bertahap.' }
    ]
  }
};

export const calculateLandDiagnosis = async (inputData) => {
  const { ph = 6.5, humidity = 74, temp = 26, targetCrop = 'padi', altitude = 250 } = inputData;
  const crop = CROP_DATABASE[targetCrop] || CROP_DATABASE.padi;

  let score = 100;

  // Calculate score penalties
  if (ph < crop.optimalPh[0]) score -= (crop.optimalPh[0] - ph) * 15;
  if (ph > crop.optimalPh[1]) score -= (ph - crop.optimalPh[1]) * 15;
  if (temp < crop.optimalTemp[0]) score -= (crop.optimalTemp[0] - temp) * 4;
  if (temp > crop.optimalTemp[1]) score -= (temp - crop.optimalTemp[1]) * 4;

  score = Math.max(50, Math.min(99, Math.round(score)));

  let adviceList = [];

  if (ph < 6.0) {
    adviceList.push(`Keasaman tanah cukup tinggi (${ph} pH). Disarankan pemberian Dolomit (Kapur Pertanian) 1.5 ton/ha.`);
  } else if (ph > 7.5) {
    adviceList.push(`Tanah cenderung alkalis (${ph} pH). Tambahkan bahan organik atau kompos matang.`);
  } else {
    adviceList.push(`Kadar keasaman tanah (pH ${ph}) sangat seimbang untuk penyerapan unsur hara NPK.`);
  }

  if (humidity > 75) {
    adviceList.push(`Kelembapan udara (${humidity}%) agak tinggi. Atur jarak tanam agar sirkulasi lancar dan mencegah jamur.`);
  } else {
    adviceList.push(`Kelembapan (${humidity}%) dan suhu (${temp}°C) sangat ideal untuk fotosintesis.`);
  }

  return {
    suitabilityScore: score,
    crop,
    status: score >= 85 ? 'Sangat Optimal' : 'Cukup Baik',
    adviceList,
    npkRecommendation: crop.npkFormula,
    wateringSchedule: humidity > 75 ? 'Penyiraman 1x sehari (Pagi)' : 'Penyiraman 2x sehari (Pagi & Sore)',
    timestamp: new Date().toISOString()
  };
};

export const diagnoseLeafImageWithAI = async (imageBuffer) => {
  // Simulated Vision AI Response
  return {
    diagnosis: 'Bercak Daun Cokelat (Helminthosporium oryzae)',
    confidence: 94.2,
    severity: 'Sedang',
    treatment: 'Aplikasikan fungisida mankozeb 2g/liter air dan tambahkan pupuk Kalium (K).'
  };
};
