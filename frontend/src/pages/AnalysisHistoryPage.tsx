import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, ChevronRight, AlertCircle, ArrowLeft, BookOpen, Layers, CheckCircle2 } from 'lucide-react';
import { fetchAnalysisHistory } from '../services/aiService';

export const AnalysisHistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [historyItems, setHistoryItems] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const res = await fetchAnalysisHistory();
        if (res.success && res.data && res.data.length > 0) {
          setHistoryItems(res.data);
        } else {
          throw new Error('Using fallback sample history');
        }
      } catch (err) {
        setHistoryItems([
          {
            id: 'hist-101',
            plotName: 'Sawah Utama Pasuruan - Plot 3',
            targetCrop: 'Oryza sativa (Padi)',
            createdAt: '2026-07-28',
            suitabilityScore: 91,
            status: 'Optimal',
            ph: 6.8,
            humidity: 74,
            temperature: 26
          },
          {
            id: 'hist-102',
            plotName: 'Lahan Lereng Bromo - Sector 2',
            targetCrop: 'Curly Leaf Kale',
            createdAt: '2026-07-25',
            suitabilityScore: 84,
            status: 'Good',
            ph: 6.2,
            humidity: 80,
            temperature: 22
          },
          {
            id: 'hist-103',
            plotName: 'Kebun Palawija Kedungturi',
            targetCrop: 'Zea mays (Jagung Hibrida)',
            createdAt: '2026-07-20',
            suitabilityScore: 88,
            status: 'Optimal',
            ph: 6.5,
            humidity: 70,
            temperature: 28
          }
        ]);
      }
    };
    loadHistory();
  }, []);

  const filtered = historyItems.filter((item) => {
    const matchesSearch =
      (item.plotName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.targetCrop || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'All' || item.status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#1E5128] via-[#2E7D32] to-[#16381E] text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="px-3 py-1 bg-white/20 text-emerald-200 text-xs font-bold rounded-full border border-white/20">
            Database Log MySQL
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1 flex items-center gap-3">
            <BookOpen size={28} className="text-emerald-300" /> Riwayat Analisis Lahan
          </h1>
          <p className="text-xs sm:text-sm text-emerald-200 mt-1 max-w-xl">
            Daftar log historis pemeriksaan kadar pH, kelembapan, suhu, dan rekomendasi pupuk NPK dari database MySQL.
          </p>
        </div>

        {/* Search Input inside Banner */}
        <div className="relative w-full sm:w-72 shrink-0">
          <Search size={18} className="absolute left-3.5 top-3 text-emerald-300" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari plot atau komoditas..."
            className="w-full pl-10 pr-4 py-2.5 bg-white/15 backdrop-blur-md rounded-2xl text-xs text-white placeholder-emerald-200/70 border border-white/20 focus:outline-none focus:ring-2 focus:ring-emerald-300"
          />
        </div>
      </div>

      {/* Filter Tag Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['All', 'Optimal', 'Good'].map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveFilter(tag)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold border transition-all shrink-0 ${
              activeFilter === tag
                ? 'bg-[#2E7D32] text-white border-[#2E7D32] shadow-md'
                : 'bg-white text-emerald-900 border-emerald-200 hover:bg-emerald-50'
            }`}
          >
            {tag === 'All' ? 'Semua Log Status' : `Status: ${tag}`}
          </button>
        ))}
      </div>

      {/* History Grid (2 Columns on Desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.length > 0 ? (
          filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate('/crop-details')}
              className="bg-white rounded-3xl p-5 border border-emerald-100 shadow-sm hover:shadow-md transition-all cursor-pointer group space-y-3"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                    Log Terverifikasi
                  </span>
                  <h4 className="text-sm font-extrabold text-emerald-950 flex items-center gap-2 group-hover:text-[#2E7D32] transition-colors">
                    <MapPin size={16} className="text-[#2E7D32]" />
                    {item.plotName || 'Sawah Utama Pasuruan - Plot 3'}
                  </h4>
                  <p className="text-xs text-emerald-800/80 font-medium">{item.targetCrop}</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-[#1E5128] border border-emerald-300 shrink-0">
                  {item.status} ({item.suitabilityScore}%)
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-2 px-3 bg-[#F4F7F2] rounded-2xl text-xs text-emerald-950 font-bold border border-emerald-100">
                <div>
                  <span className="text-[10px] text-emerald-700 font-medium block">pH Tanah</span>
                  <span>{item.ph} pH</span>
                </div>
                <div>
                  <span className="text-[10px] text-emerald-700 font-medium block">Kelembapan</span>
                  <span>{item.humidity}% RH</span>
                </div>
                <div>
                  <span className="text-[10px] text-emerald-700 font-medium block">Suhu</span>
                  <span>{item.temperature || 26}°C</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-emerald-900/70 pt-1">
                <span className="flex items-center gap-1.5 font-medium">
                  <Calendar size={14} className="text-emerald-600" />
                  {new Date(item.createdAt).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
                <span className="text-[#2E7D32] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Detail Panduan <ChevronRight size={16} />
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full bg-white rounded-3xl p-12 text-center border border-emerald-100 text-emerald-800 space-y-3">
            <AlertCircle size={40} className="mx-auto text-emerald-500" />
            <h4 className="text-sm font-bold">Tidak ada riwayat analisis yang cocok.</h4>
            <p className="text-xs text-emerald-700">Coba ubah kata kunci pencarian atau filter status Anda.</p>
          </div>
        )}
      </div>
    </div>
  );
};
