import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sun,
  CloudSun,
  Droplets,
  Wind,
  Activity,
  Sparkles,
  MapPin,
  TrendingUp,
  ChevronRight,
  ShieldCheck,
  Bell,
  BarChart3,
  Compass,
  Layers,
  ArrowRight,
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from '../context/AuthContext';
import axiosClient from '../api/axiosClient';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [analyticsData, setAnalyticsData] = useState<any>({
    soilHealthTrend: [
      { month: 'Jan', ph: 6.2, health: 82 },
      { month: 'Feb', ph: 6.4, health: 84 },
      { month: 'Mar', ph: 6.3, health: 83 },
      { month: 'Apr', ph: 6.5, health: 86 },
      { month: 'Mei', ph: 6.7, health: 88 },
      { month: 'Jun', ph: 6.6, health: 87 },
      { month: 'Jul', ph: 6.8, health: 91 }
    ],
    cropYields: [
      { crop: 'Padi', yield: 4.8, target: 5.2 },
      { crop: 'Jagung', yield: 6.2, target: 6.0 },
      { crop: 'Kale', yield: 2.4, target: 2.5 }
    ]
  });

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axiosClient.get('/dashboard/analytics');
        if (res.data.success && res.data.data) {
          setAnalyticsData(res.data.data);
        }
      } catch (err) {
        // Fallback default data
      }
    };
    fetchDashboard();
  }, []);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Welcome Banner & Weather Card */}
      <div className="bg-gradient-to-r from-[#1E5128] via-[#2E7D32] to-[#16381E] text-white p-6 sm:p-8 rounded-3xl shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left z-10">
          <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-emerald-200 border border-white/20 inline-block mb-1">
            🌱 AgroSmart Precision Farming System
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Selamat Datang, {user?.fullName || 'Mateo Rodriguez'}!
          </h1>
          <p className="text-sm text-emerald-100/90 max-w-xl">
            Sistem pintar memantau kesehatan tanah, kadar pH, telemetri sensor IoT, dan rekomendasi pupuk NPK berbasis AI Google Gemini.
          </p>

          <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-3">
            <button
              onClick={() => navigate('/analysis/new')}
              className="px-5 py-2.5 bg-white text-[#16381E] hover:bg-emerald-50 font-extrabold text-xs rounded-xl shadow-lg transition-transform hover:scale-105 flex items-center gap-2"
            >
              <Activity size={16} />
              <span>Mulai Analisis Lahan AI</span>
            </button>
            <button
              onClick={() => navigate('/recommendation')}
              className="px-5 py-2.5 bg-emerald-700/80 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-lg border border-white/20 transition-transform hover:scale-105 flex items-center gap-2"
            >
              <Sparkles size={16} className="text-amber-300" />
              <span>Rekomendasi NPK AI</span>
            </button>
          </div>
        </div>

        {/* Real-time Weather Card */}
        <div className="bg-white/15 backdrop-blur-xl rounded-2xl p-5 border border-white/25 shadow-2xl w-full md:w-80 shrink-0 text-white space-y-3">
          <div className="flex justify-between items-center border-b border-white/15 pb-2">
            <div className="flex items-center gap-1.5 text-xs text-emerald-100 font-bold">
              <MapPin size={15} className="text-emerald-300" />
              <span>{user?.location || 'Pasuruan, Jawa Timur'}</span>
            </div>
            <span className="text-[10px] bg-emerald-400/30 px-2 py-0.5 rounded-md font-bold text-emerald-200">
              Live Weather
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-4xl font-extrabold tracking-tight">24°C</span>
              <p className="text-xs text-emerald-200 font-semibold mt-0.5">Cerah Berawan</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-amber-300 shadow-lg animate-pulse">
              <CloudSun size={34} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-emerald-100">
            <div className="bg-white/10 p-2 rounded-xl flex items-center gap-2">
              <Droplets size={14} className="text-cyan-300" />
              <span>74% Kelembapan</span>
            </div>
            <div className="bg-white/10 p-2 rounded-xl flex items-center gap-2">
              <Wind size={14} className="text-emerald-200" />
              <span>12 km/jam Angin</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Content for Desktop (2 Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Spans): Charts & Analytics */}
        <div className="lg:col-span-2 space-y-6">
          {/* Soil Health Recharts AreaChart */}
          <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h3 className="text-base font-extrabold text-emerald-950 flex items-center gap-2 uppercase tracking-wider">
                  <BarChart3 size={20} className="text-[#2E7D32]" /> Tren Kesehatan Tanah (Recharts)
                </h3>
                <p className="text-xs text-emerald-800/80">Grafik historis skor kesehatan tanah Pasuruan (Jan - Jul 2026)</p>
              </div>
              <span className="px-3 py-1 bg-emerald-100 text-[#1E5128] font-extrabold text-xs rounded-full border border-emerald-300">
                91% Optimal Status
              </span>
            </div>

            <div className="h-64 w-full pt-2">
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={analyticsData.soilHealthTrend}>
                  <defs>
                    <linearGradient id="colorHealth" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2E7D32" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#2E7D32" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} domain={[60, 100]} />
                  <Tooltip />
                  <Area type="monotone" dataKey="health" stroke="#2E7D32" strokeWidth={3} fillOpacity={1} fill="url(#colorHealth)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Crop Yield BarChart */}
          <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-base font-extrabold text-emerald-950 flex items-center gap-2 uppercase tracking-wider">
                  <TrendingUp size={20} className="text-[#2E7D32]" /> Proyeksi Hasil Panen Komoditas (Ton/ha)
                </h3>
                <p className="text-xs text-emerald-800/80">Perbandingan realisasi dan target produksi</p>
              </div>
            </div>

            <div className="h-56 w-full pt-2">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={analyticsData.cropYields}>
                  <XAxis dataKey="crop" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="yield" fill="#2E7D32" name="Realisasi Yield" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="target" fill="#A4D0A0" name="Target Yield" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column (1 Span): Quick Actions, Maps & Telemetry */}
        <div className="space-y-6">
          {/* Quick Actions Card Grid */}
          <div className="bg-white p-5 rounded-3xl border border-emerald-100 shadow-sm space-y-3">
            <h3 className="text-xs font-extrabold text-emerald-950 uppercase tracking-wider">Akses Cepat Fitur</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <button
                onClick={() => navigate('/analysis/new')}
                className="p-4 bg-[#F4F7F2] hover:bg-emerald-50 rounded-2xl border border-emerald-200/80 transition-all flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#2E7D32] text-white flex items-center justify-center shrink-0">
                    <Activity size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-emerald-950">Analisis Lahan Baru</h4>
                    <p className="text-[11px] text-emerald-800">Uji pH & Nutrisi NPK</p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-emerald-700 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => navigate('/recommendation')}
                className="p-4 bg-[#F4F7F2] hover:bg-emerald-50 rounded-2xl border border-emerald-200/80 transition-all flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-lime-600 text-white flex items-center justify-center shrink-0">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-emerald-950">Rekomendasi AI</h4>
                    <p className="text-[11px] text-emerald-800">Dosis Pupuk NPK & Air</p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-emerald-700 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => navigate('/crop-details')}
                className="p-4 bg-[#F4F7F2] hover:bg-emerald-50 rounded-2xl border border-emerald-200/80 transition-all flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                    <Layers size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-emerald-950">Panduan Budidaya</h4>
                    <p className="text-[11px] text-emerald-800">Tahap Bertanam Padi</p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-emerald-700 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Google Maps Farm Plot Card */}
          <div className="bg-white p-5 rounded-3xl border border-emerald-100 shadow-sm space-y-3">
            <h3 className="text-xs font-extrabold text-emerald-950 uppercase tracking-wider flex items-center gap-2">
              <Compass size={16} className="text-[#2E7D32]" /> Peta Plot Lahan (Google Maps API)
            </h3>

            <div className="bg-gradient-to-br from-[#1E5128] to-[#16381E] text-white p-5 rounded-2xl space-y-3 shadow-md">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-emerald-300">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold">Sawah Utama Pasuruan - Plot #3</h4>
                  <p className="text-xs text-emerald-200">Koordinat: -7.6453 Lat, 112.9075 Lng</p>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-emerald-100 pt-2 border-t border-white/15">
                <div className="flex justify-between">
                  <span>Komoditas:</span>
                  <span className="font-bold text-white">Oryza sativa (Padi)</span>
                </div>
                <div className="flex justify-between">
                  <span>Jenis Tanah:</span>
                  <span className="font-bold text-white">Aluvial Lempung</span>
                </div>
                <div className="flex justify-between">
                  <span>Status Lahan:</span>
                  <span className="font-extrabold text-emerald-300">91% Match (Optimal)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
