import React, { ReactNode } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  Home,
  Activity,
  Sparkles,
  BookOpen,
  User as UserIcon,
  Leaf,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Search,
  Bell
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LayoutProps {
  children: ReactNode;
}

export const MainLayout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Home },
    { path: '/analysis/new', label: 'Analisis Lahan', icon: Activity },
    { path: '/recommendation', label: 'Rekomendasi AI', icon: Sparkles },
    { path: '/history', label: 'Riwayat Log', icon: BookOpen },
    { path: '/profile', label: 'Profil Petani', icon: UserIcon },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7F2] text-[#191C19] flex flex-col font-sans antialiased">
      {/* Top Navbar for Desktop & Tablet */}
      <header className="sticky top-0 z-50 bg-[#16381E]/95 backdrop-blur-xl border-b border-emerald-800/40 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-[#2E7D32] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Leaf size={22} className="text-white" />
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight text-white">AgroSmart</span>
              <span className="hidden sm:inline-block text-[10px] bg-emerald-500/30 text-emerald-300 font-extrabold ml-2 px-2 py-0.5 rounded-full border border-emerald-400/30">
                PRO 2.0
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-white/10 p-1.5 rounded-2xl border border-white/15">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#2E7D32] text-white shadow-md shadow-emerald-900/30'
                      : 'text-emerald-100 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* User Profile & Actions Header */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link to="/profile" className="flex items-center gap-2 hover:opacity-90">
                  <img
                    src={user?.avatarUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'}
                    alt="Avatar"
                    className="w-9 h-9 rounded-xl border-2 border-emerald-300/60 object-cover shadow-sm"
                  />
                  <div className="hidden lg:block text-left">
                    <p className="text-xs font-bold text-white leading-tight">{user?.fullName || 'Mateo Rodriguez'}</p>
                    <p className="text-[10px] text-emerald-200">{user?.role || 'FARMER'}</p>
                  </div>
                </Link>
                <button
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-red-500/20 text-emerald-200 hover:text-red-300 flex items-center justify-center border border-white/15 transition-colors"
                  title="Keluar"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white hover:bg-white/10 transition-colors"
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#2E7D32] hover:bg-[#1E5128] text-white shadow-md transition-colors"
                >
                  Daftar Akun
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {children}
      </main>

      {/* Mobile Bottom Navigation (Visually hidden on MD+ Desktop) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#16381E]/95 backdrop-blur-xl border-t border-emerald-800/40 px-2 flex items-center justify-around z-50 text-emerald-300">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
                isActive ? 'text-white scale-105' : 'text-emerald-400/60 hover:text-white'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-emerald-300' : ''} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
