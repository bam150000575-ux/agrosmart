import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, MapPin, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import axiosClient from '../api/axiosClient';

const registerSchema = z.object({
  fullName: z.string().min(2, 'Nama lengkap minimal 2 karakter'),
  email: z.string().min(1, 'Email wajib diisi').email('Format email tidak valid'),
  password: z.string().min(6, 'Kata sandi minimal 6 karakter'),
  location: z.string().min(2, 'Lokasi lahan wajib diisi'),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      location: 'Pasuruan, Jawa Timur',
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setLoading(true);
      setErrorMessage(null);
      const res = await axiosClient.post('/auth/register', data);

      if (res.data.success && res.data.data) {
        const { token, user } = res.data.data;
        login(token, user);
        navigate('/profile');
      }
    } catch (err: any) {
      setErrorMessage(err.response?.data?.message || 'Registrasi gagal. Silakan periksa kembali data Anda.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-[#1E5128] via-[#163E1F] to-[#0E2E16] text-white">
      <div className="pt-4 text-center">
        <h2 className="text-2xl font-bold tracking-tight">Daftar Akun Petani</h2>
        <p className="text-xs text-emerald-200/80 mt-1 font-medium">
          Bergabung dengan Komunitas Pertanian Cerdas AgroSmart
        </p>
      </div>

      <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl text-[#191C19] border border-white/40 my-auto">
        {errorMessage && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold flex items-center gap-2">
            <AlertCircle size={16} className="shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-emerald-950 mb-1">Nama Lengkap</label>
            <div className="relative">
              <User size={18} className="absolute left-3 top-3 text-emerald-700" />
              <input
                type="text"
                {...register('fullName')}
                placeholder="Budi Santoso"
                className="w-full pl-10 pr-4 py-2 bg-[#F4F7F2] rounded-xl text-xs font-semibold text-emerald-950 border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
              />
            </div>
            {errors.fullName && <p className="text-[10px] text-red-600 font-bold mt-0.5">{errors.fullName.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-emerald-950 mb-1">Email Petani</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-3 text-emerald-700" />
              <input
                type="email"
                {...register('email')}
                placeholder="budi@agrosmart.id"
                className="w-full pl-10 pr-4 py-2 bg-[#F4F7F2] rounded-xl text-xs font-semibold text-emerald-950 border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
              />
            </div>
            {errors.email && <p className="text-[10px] text-red-600 font-bold mt-0.5">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-emerald-950 mb-1">Lokasi Lahan Pertanian</label>
            <div className="relative">
              <MapPin size={18} className="absolute left-3 top-3 text-emerald-700" />
              <input
                type="text"
                {...register('location')}
                placeholder="Kabupaten Pasuruan, Jawa Timur"
                className="w-full pl-10 pr-4 py-2 bg-[#F4F7F2] rounded-xl text-xs font-semibold text-emerald-950 border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
              />
            </div>
            {errors.location && <p className="text-[10px] text-red-600 font-bold mt-0.5">{errors.location.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-emerald-950 mb-1">Kata Sandi</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3 top-3 text-emerald-700" />
              <input
                type="password"
                {...register('password')}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2 bg-[#F4F7F2] rounded-xl text-xs font-semibold text-emerald-950 border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
              />
            </div>
            {errors.password && <p className="text-[10px] text-red-600 font-bold mt-0.5">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-2 bg-gradient-to-r from-[#2E7D32] to-[#1E5128] text-white font-bold rounded-xl shadow-lg shadow-emerald-900/20 hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50 text-xs"
          >
            <span>{loading ? 'Membuat Akun...' : 'Buat Akun Baru'}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div className="mt-3 pt-3 border-t border-emerald-100 text-center">
          <p className="text-xs text-emerald-900 font-medium">
            Sudah terdaftar?{' '}
            <Link to="/login" className="text-[#2E7D32] font-bold underline">
              Masuk Saja
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
