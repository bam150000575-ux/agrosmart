import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, CheckCircle2, Droplets, Layers, BookmarkPlus } from 'lucide-react';

export const RecommendationPage: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem('last_analysis_result');
    if (saved) {
      setData(JSON.parse(saved));
    } else {
      setData({
        suitabilityScore: 91,
        crop: {
          name: 'Oryza sativa (Padi)',
          image: 'https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&w=800&q=80',
          waterRequirement: '800 - 1200 mm'
        },
        npkRecommendation: { n: 120, p: 60, k: 60 },
        wateringSchedule: 'Penyiraman 1x sehari (Pagi)',
        adviceList: [
          'Tingkat keasaman tanah (6.5 pH) berada pada kondisi ideal untuk penyerapan nutrisi NPK.',
          'Kelembapan udara (74%) dan suhu (26°C) mendukung proses fotosintesis optimal.'
        ]
      });
    }
  }, []);

  const score = data?.suitabilityScore || 91;
  const crop = data?.crop || { name: 'Oryza sativa (Padi)' };
  const npk = data?.npkRecommendation || { n: 120, p: 60, k: 60 };

  return (
    <div className="flex-1 flex flex-col bg-[#F4F7F2] text-[#191C19]">
      <div className="relative h-44 w-full bg-[#1E5128]">
        <img src={crop?.image} alt={crop?.name} className="w-full h-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16381E] via-[#16381E]/40 to-transparent"></div>

        <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-white">
          <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold border border-white/30 flex items-center gap-1">
            <Sparkles size={13} className="text-amber-300" /> Hasil Rekomendasi AI
          </span>
          <button
            onClick={() => navigate('/history')}
            className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white"
          >
            <BookmarkPlus size={18} />
          </button>
        </div>

        <div className="absolute bottom-4 left-4 right-4 text-white">
          <p className="text-[11px] font-semibold text-emerald-300 uppercase tracking-wider">Komoditas Direkomendasikan</p>
          <h2 className="text-xl font-extrabold tracking-tight">{crop?.name}</h2>
        </div>
      </div>

      <div className="p-5 space-y-4 my-auto overflow-y-auto">
        <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-md flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">Skor Kecocokan Lahan</span>
            <h3 className="text-lg font-extrabold text-[#16381E]">Tingkat Kesesuaian Tinggi</h3>
            <p className="text-xs text-emerald-900/80">Lahan memenuhi 90%+ syarat tumbuh optimal</p>
          </div>

          <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="40" cy="40" r="32" stroke="#E2ECD8" strokeWidth="7" fill="transparent" />
              <circle
                cx="40"
                cy="40"
                r="32"
                stroke="#2E7D32"
                strokeWidth="7"
                fill="transparent"
                strokeDasharray="200"
                strokeDashoffset={200 - (200 * score) / 100}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-base font-extrabold text-[#1E5128]">{score}%</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-950">
              <Layers size={16} className="text-[#2E7D32]" /> Formula NPK Dosis
            </div>
            <p className="text-sm font-extrabold text-[#1E5128] pt-1">
              {npk.n}N - {npk.p}P - {npk.k}K
            </p>
            <p className="text-[10px] text-emerald-700 font-medium">kg/hektar per musim</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-950">
              <Droplets size={16} className="text-cyan-600" /> Jadwal Air
            </div>
            <p className="text-sm font-extrabold text-cyan-900 pt-1">{data?.wateringSchedule || 'Penyiraman 1x/hari'}</p>
            <p className="text-[10px] text-cyan-700 font-medium">Kebutuhan: {crop?.waterRequirement || '800-1200 mm'}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm space-y-3">
          <h4 className="text-xs font-extrabold text-emerald-950 flex items-center gap-1.5">
            <CheckCircle2 size={16} className="text-[#2E7D32]" /> Rekomendasi Olah Lahan AI
          </h4>
          <div className="space-y-2">
            {(data?.adviceList || []).map((adv: string, idx: number) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-emerald-950 bg-[#F4F7F2] p-2.5 rounded-xl border border-emerald-200/60">
                <span className="w-4 h-4 rounded-full bg-[#2E7D32] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="font-medium leading-relaxed">{adv}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => navigate('/crop-details')}
          className="w-full py-4 bg-gradient-to-r from-[#2E7D32] to-[#1E5128] text-white font-extrabold rounded-2xl shadow-lg shadow-emerald-900/20 hover:opacity-95 text-sm flex items-center justify-center gap-2"
        >
          <span>Lihat Panduan Bertanam Lengkap</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
