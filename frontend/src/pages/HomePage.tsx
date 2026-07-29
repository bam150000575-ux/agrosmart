import React from 'react';
import { Leaf, Sparkles, Cpu } from 'lucide-react';
import { Button } from '../components/Button';

export const HomePage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-[#FAFDF8] via-[#EFF6EC] to-[#E2ECD8]">
      <div className="flex justify-between items-center pt-2">
        <span className="px-3 py-1 bg-emerald-100/80 rounded-full text-emerald-800 text-xs font-semibold flex items-center gap-1 border border-emerald-300/60">
          <Sparkles size={14} className="text-amber-500 animate-pulse" />
          Clean Architecture React 19
        </span>
        <span className="text-xs text-emerald-700 font-bold">AgroSmart v2</span>
      </div>

      <div className="my-auto text-center py-6">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#2E7D32] to-[#1E5128] mx-auto flex items-center justify-center text-white shadow-2xl shadow-emerald-900/30 mb-4 transform rotate-3">
          <Leaf size={48} />
        </div>
        <h1 className="text-3xl font-extrabold text-[#16381E] tracking-tight">
          Agro<span className="text-[#4E9F3D]">Smart</span>
        </h1>
        <p className="text-xs text-emerald-900/80 mt-2 font-medium max-w-[260px] mx-auto">
          Smart Crop Recommendation & Agriculture Intelligence Solution
        </p>
      </div>

      <div className="space-y-3 pb-4">
        <Button onClick={() => alert('Project configuration setup verified!')}>
          <Cpu size={18} />
          <span>Konfigurasi Siap</span>
        </Button>
      </div>
    </div>
  );
};
