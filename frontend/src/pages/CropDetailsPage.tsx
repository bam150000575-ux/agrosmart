import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sun, Thermometer, Droplets, Compass } from 'lucide-react';

export const CropDetailsPage: React.FC = () => {
  const navigate = useNavigate();

  const crop = {
    name: 'Oryza sativa (Padi / Rice)',
    category: 'Pangan Utama',
    harvestDays: '110 - 120 Hari',
    image: 'https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&w=800&q=80',
    optimalPh: [6.0, 7.5],
    optimalTemp: [20, 32],
    waterRequirement: '800 - 1200 mm',
    plantingSteps: [
      { step: 1, title: 'Pengolahan Tanah & Penggenangan', desc: 'Bajak tanah kedalaman 20cm dan rendam air selama 7-10 hari.' },
      { step: 2, title: 'Penyemaian & Penanaman Bibit', desc: 'Semaikan benih unggul selama 18-20 hari. Tanam bibit dengan jarak 20x20 cm.' },
      { step: 3, title: 'Pemupukan Berimbang NPK', desc: 'Berikan Urea (N) dan NPK Phonska pada 10 HST dan 30 HST.' },
      { step: 4, title: 'Pengendalian Hama & Panen', desc: 'Monitor jamur Blas dan lakukan panen saat 90% bulir menguning.' }
    ]
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F4F7F2] text-[#191C19]">
      <div className="relative h-52 w-full bg-[#1E5128]">
        <img src={crop.image} alt={crop.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16381E] via-transparent to-black/40"></div>

        <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-white">
          <button
            onClick={() => navigate('/recommendation')}
            className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white border border-white/20"
          >
            <ArrowLeft size={18} />
          </button>
        </div>

        <div className="absolute bottom-4 left-4 right-4 text-white">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/80 text-[10px] font-extrabold uppercase tracking-wider text-white">
            {crop.category}
          </span>
          <h2 className="text-xl font-extrabold tracking-tight mt-1">{crop.name}</h2>
          <p className="text-xs text-emerald-200 font-medium">Estimasi Masa Panen: {crop.harvestDays}</p>
        </div>
      </div>

      <div className="p-5 space-y-4 my-auto overflow-y-auto">
        <div className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-sm space-y-3">
          <h3 className="text-xs font-extrabold text-emerald-950 uppercase tracking-wider">Syarat Tumbuh Optimal</h3>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-[#F4F7F2] rounded-xl flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-200/60 text-[#1E5128] flex items-center justify-center shrink-0">
                <Compass size={18} />
              </div>
              <div>
                <p className="text-[10px] text-emerald-800 font-bold">pH Tanah</p>
                <p className="text-xs font-extrabold text-[#1E5128]">{crop.optimalPh[0]} - {crop.optimalPh[1]} pH</p>
              </div>
            </div>

            <div className="p-3 bg-[#F4F7F2] rounded-xl flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-200/60 text-amber-800 flex items-center justify-center shrink-0">
                <Thermometer size={18} />
              </div>
              <div>
                <p className="text-[10px] text-amber-900 font-bold">Suhu</p>
                <p className="text-xs font-extrabold text-amber-950">{crop.optimalTemp[0]} - {crop.optimalTemp[1]}°C</p>
              </div>
            </div>

            <div className="p-3 bg-[#F4F7F2] rounded-xl flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-cyan-200/60 text-cyan-800 flex items-center justify-center shrink-0">
                <Droplets size={18} />
              </div>
              <div>
                <p className="text-[10px] text-cyan-900 font-bold">Air</p>
                <p className="text-xs font-extrabold text-cyan-950">{crop.waterRequirement}</p>
              </div>
            </div>

            <div className="p-3 bg-[#F4F7F2] rounded-xl flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-orange-200/60 text-orange-800 flex items-center justify-center shrink-0">
                <Sun size={18} />
              </div>
              <div>
                <p className="text-[10px] text-orange-900 font-bold">Cahaya</p>
                <p className="text-xs font-extrabold text-orange-950">Full Sun</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-sm space-y-4">
          <h3 className="text-xs font-extrabold text-emerald-950 uppercase tracking-wider">
            Panduan Bertanam Tahap demi Tahap
          </h3>

          <div className="space-y-4 relative pl-4 border-l-2 border-emerald-200 ml-2">
            {crop.plantingSteps.map((s, idx) => (
              <div key={idx} className="relative">
                <div className="absolute -left-[25px] top-0 w-6 h-6 rounded-full bg-[#2E7D32] text-white flex items-center justify-center text-[11px] font-bold shadow-md">
                  {s.step}
                </div>
                <div className="bg-[#F4F7F2] p-3 rounded-xl border border-emerald-100">
                  <h4 className="text-xs font-extrabold text-emerald-950">{s.title}</h4>
                  <p className="text-[11px] text-emerald-900/80 mt-1 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
