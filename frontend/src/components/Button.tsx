import React, { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = 'w-full py-3.5 px-6 rounded-full font-extrabold transition-all flex items-center justify-center gap-2';
  const variants = {
    primary: 'bg-gradient-to-r from-[#2E7D32] to-[#1E5128] text-white shadow-lg shadow-emerald-900/20 hover:opacity-95',
    secondary: 'bg-[#E8F5E9] text-[#1E5128] hover:bg-[#D8E9A8]',
    outline: 'border-2 border-[#2E7D32] text-[#2E7D32] hover:bg-[#E8F5E9]'
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
