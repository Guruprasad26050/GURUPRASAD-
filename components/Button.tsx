import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ButtonProps {
  text: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'download';
  icon?: LucideIcon;
  disabled?: boolean;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  text, 
  onClick, 
  variant = 'primary', 
  icon: Icon, 
  disabled, 
  fullWidth = true 
}) => {
  const baseStyle = `py-3.5 px-6 rounded-lg font-bold text-sm flex items-center justify-center transition-all active:scale-95 ${fullWidth ? 'w-full' : ''}`;
  
  // AOCP Light Green Theme
  const variants = {
    primary: "bg-[#8BC53F] text-white shadow-lg shadow-green-200 hover:bg-[#7ab332]",
    secondary: "bg-white text-slate-800 border border-slate-200 hover:bg-slate-50",
    download: "bg-slate-800 text-white hover:bg-slate-900"
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {Icon && <Icon size={18} className="mr-2" />}
      {text}
    </button>
  );
};

export default Button;