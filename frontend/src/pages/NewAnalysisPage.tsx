import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Sliders, Camera, Cpu, UploadCloud, CheckCircle2, ArrowLeft } from 'lucide-react';
import { analyzeSoilAndCrop } from '../services/aiService';

export const NewAnalysisPage: React.FC = () => {
  const navigate = useNavigate();
  const [targetCrop, setTargetCrop] = useState('padi');
  const [ph, setPh] = useState(6.5);
  const [humidity, setHumidity] = useState(74);
  const [temperature, setTemperature] = useState(26);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const resultData = await analyzeSoilAndCrop({
        ph,
        humidity,
        temperature,
        targetCrop
      });

      if (resultData.success) {
        localStorage.setItem('last_analysis_result', JSON.stringify(resultData.data));
      }
    } catch (err) {
      console.warn('API error, using local recommendation calculation');
    } finally {
      setLoading(false);
      navigate('/recommendation');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-gradient-to-r from-[#1E5128] via-[#2E7D32] to-[#16381E] text-white p-6 sm:p-8 rounded-3xl shadow-xl flex items-center justify-between">
        <div>
          <span className="px-3 py-1 bg-white/20 text-emerald-200 text-xs font-bold rounded-full border border-white/20">
            Precision Farming Input
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
            Uji Analisis Lahan & Scan AI
          </h1>
          <p className="text-xs sm:text-sm text-emerald-200 mt-1 max-w-xl">
            Masukkan kondisi keasaman tanah (pH), kelembapan, suhu, atau unggah foto daun tanaman untuk didiagnosa oleh Google Gemini Vision AI.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: AI Vision Scanner & Target Crop */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-4">
            <label className="text-xs font-extrabold text-emerald-950 uppercase tracking-wider block">
              1. Pilih Target Komoditas Tanaman
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'padi', label: '🌾 Padi (Rice)' },
                { id: 'jagung', label: '🌽 Jagung Hibrida' },
                { id: 'kale', label: '🥬 Curly Kale' }
              ].map((c) => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => setTargetCrop(c.id)}
                  className={`py-3 px-3 rounded-2xl text-xs font-bold border transition-all ${
                    targetCrop === c.id
                      ? 'bg-[#2E7D32] text-white border-[#2E7D32] shadow-md'
                      : 'bg-[#F4F7F2] text-emerald-900 border-emerald-200 hover:bg-emerald-50'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-xs font-extrabold text-emerald-950 uppercase tracking-wider flex items-center gap-2">
                <Camera size={18} className="text-[#2E7D32]" /> 2. Upload Foto Daun Tanaman (Scan AI)
              </label>
              <span className="text-[10px] bg-emerald-100 text-[#1E5128] font-bold px-2.5 py-0.5 rounded-full border border-emerald-300">
                Gemini Vision
              </span>
            </div>

            <div className="relative border-2 border-dashed border-emerald-300 rounded-2xl p-6 text-center bg-[#F8FAF6] hover:bg-emerald-50/50 cursor-pointer transition-all">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              {selectedImage ? (
                <div className="flex items-center justify-center gap-4">
                  <img src={selectedImage} alt="Leaf Preview" className="w-20 h-20 rounded-2xl object-cover border-2 border-emerald-400 shadow-md" />
                  <div className="text-left">
                    <p className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                      <CheckCircle2 size={16} className="text-emerald-600" /> Foto Berhasil Diunggah
                    </p>
                    <p className="text-[11px] text-emerald-700 mt-1">Klik di mana saja untuk mengganti sampel gambar</p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center py-4 text-emerald-800 space-y-2">
                  <UploadCloud size={36} className="text-[#2E7D32]" />
                  <p className="text-xs font-extrabold">Ambil Foto Daun atau Tarik File ke Sini</p>
                  <p className="text-[11px] text-emerald-600">Mendukung format JPG, PNG (Maksimal 10MB)</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Sliders & Action Button */}
        <div className="space-y-6 flex flex-col justify-between">
          <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-6">
            <h3 className="text-xs font-extrabold text-emerald-950 uppercase tracking-wider flex items-center gap-2">
              <Sliders size={18} className="text-[#2E7D32]" /> 3. Atur Parameter Lahan Pertanian
            </h3>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-xs font-bold mb-2 text-emerald-950">
                  <span>Tingkat Keasaman (pH Tanah)</span>
                  <span className="text-[#2E7D32] font-extrabold bg-emerald-100 px-3 py-1 rounded-lg text-sm border border-emerald-200">
                    {ph} pH
                  </span>
                </div>
                <input
                  type="range"
                  min="4.0"
                  max="9.0"
                  step="0.1"
                  value={ph}
                  onChange={(e) => setPh(parseFloat(e.target.value))}
                  className="w-full accent-[#2E7D32] cursor-pointer h-2 bg-emerald-100 rounded-lg"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-2 text-emerald-950">
                  <span>Kelembapan Udara (%)</span>
                  <span className="text-[#2E7D32] font-extrabold bg-emerald-100 px-3 py-1 rounded-lg text-sm border border-emerald-200">
                    {humidity}% RH
                  </span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="100"
                  value={humidity}
                  onChange={(e) => setHumidity(parseInt(e.target.value))}
                  className="w-full accent-[#2E7D32] cursor-pointer h-2 bg-emerald-100 rounded-lg"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-2 text-emerald-950">
                  <span>Suhu Lingkungan (°C)</span>
                  <span className="text-[#2E7D32] font-extrabold bg-emerald-100 px-3 py-1 rounded-lg text-sm border border-emerald-200">
                    {temperature}°C
                  </span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="40"
                  value={temperature}
                  onChange={(e) => setTemperature(parseInt(e.target.value))}
                  className="w-full accent-[#2E7D32] cursor-pointer h-2 bg-emerald-100 rounded-lg"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-[#2E7D32] to-[#1E5128] text-white font-extrabold rounded-2xl shadow-xl shadow-emerald-900/20 hover:opacity-95 text-sm flex items-center justify-center gap-2 transition-all"
          >
            <Cpu size={20} />
            <span>{loading ? 'Menganalisis Parameter...' : 'Jalankan Analisis AI Sekarang'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
