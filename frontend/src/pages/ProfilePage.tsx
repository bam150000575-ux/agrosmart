import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User as UserIcon, MapPin, LogOut, ShieldCheck, Mail, Calendar, Cpu, Layers } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import axiosClient from '../api/axiosClient';

export const ProfilePage: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState<any>(user);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axiosClient.get('/auth/me');
        if (res.data.success) {
          setProfileData(res.data.data);
        }
      } catch (err) {
        // Fallback to auth context
      }
    };
    fetchProfile();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Profile Top Banner */}
      <div className="bg-gradient-to-r from-[#1E5128] via-[#2E7D32] to-[#16381E] text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col sm:flex-row items-center gap-6">
        <img
          src={profileData?.avatarUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'}
          alt="Profile Avatar"
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl border-4 border-emerald-300/60 object-cover shadow-2xl shrink-0"
        />
        <div className="text-center sm:text-left space-y-2">
          <span className="px-3 py-1 bg-white/20 text-emerald-200 text-xs font-bold rounded-full border border-white/20">
            Terverifikasi (JWT Active)
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {profileData?.fullName || 'Mateo Rodriguez'}
          </h1>
          <p className="text-sm text-emerald-200">{profileData?.email || 'mateo.rodriguez@agrosmart.id'}</p>
          <div className="inline-flex items-center gap-1.5 text-xs bg-white/15 px-3.5 py-1 rounded-full text-emerald-100 border border-white/20 mt-1">
            <MapPin size={14} className="text-emerald-300" />
            <span>{profileData?.location || 'Pasuruan, Jawa Timur'}</span>
          </div>
        </div>
      </div>

      {/* Grid Content 2 Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-emerald-950 uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck size={18} className="text-[#2E7D32]" /> Informasi Sesi & Otorisasi
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-2 border-b border-emerald-50">
              <span className="text-emerald-800 font-medium">Peran Pengguna</span>
              <span className="font-extrabold text-emerald-950 bg-emerald-100 px-3 py-1 rounded-full">
                {profileData?.role || 'FARMER'}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-emerald-50">
              <span className="text-emerald-800 font-medium">Enkripsi Kata Sandi</span>
              <span className="font-bold text-emerald-950">Bcryptjs (Salt Round 10)</span>
            </div>
            <div className="flex justify-between py-2 border-b border-emerald-50">
              <span className="text-emerald-800 font-medium">Masa Berlaku Token</span>
              <span className="font-bold text-emerald-950">7 Hari Sesi Aktif</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold text-emerald-950 uppercase tracking-wider flex items-center gap-2">
              <Layers size={18} className="text-[#2E7D32]" /> Akses Lahan Pertanian
            </h3>
            <p className="text-xs text-emerald-900/80 leading-relaxed">
              Akun Anda terhubung dengan database MySQL lokal di Pasuruan, Jawa Timur. Seluruh log hasil analisis tanah dan scan AI Gemini akan tersimpan secara otomatis.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="w-full py-4 bg-red-50 hover:bg-red-100 text-red-700 font-extrabold rounded-2xl border border-red-200 transition-all text-xs flex items-center justify-center gap-2 shadow-sm mt-4"
          >
            <LogOut size={18} />
            <span>Keluar dari Akun Petani</span>
          </button>
        </div>
      </div>
    </div>
  );
};
