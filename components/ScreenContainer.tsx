import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface ScreenContainerProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  onBack?: () => void;
  showWave?: boolean;
}

const ScreenContainer: React.FC<ScreenContainerProps> = ({ 
  children, 
  title, 
  subtitle, 
  onBack, 
  showWave = false 
}) => (
  <div className="flex flex-col h-screen bg-slate-50 font-sans text-slate-800 overflow-hidden relative max-w-md mx-auto shadow-2xl">
    {/* Header */}
    <div className="bg-white shadow-sm z-20 sticky top-0">
      <div className="h-2 bg-[#8BC53F] w-full"></div> {/* AOCP Light Green Brand Color */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center">
          {onBack && (
            <button onClick={onBack} className="mr-3 p-2 hover:bg-green-50 rounded-full text-[#5c8a2e] transition-colors">
              <ArrowLeft size={24} />
            </button>
          )}
          <div>
            <h1 className="text-lg font-bold text-slate-800 tracking-tight leading-none">{title}</h1>
            {subtitle && <p className="text-xs text-[#8BC53F] font-bold mt-0.5">{subtitle}</p>}
          </div>
        </div>
        <div className="w-10 h-10 bg-green-50 rounded-lg border border-green-100 flex items-center justify-center text-[#5c8a2e] font-black text-xs">
          AOCP
        </div>
      </div>
    </div>

    {/* Wave Background */}
    {showWave && (
      <div className="absolute top-20 left-0 w-full h-64 bg-gradient-to-b from-green-50/50 to-transparent -z-0 pointer-events-none">
        <svg className="absolute bottom-0 w-full h-16 text-slate-50 fill-current" viewBox="0 0 1440 320" preserveAspectRatio="none">
           <path fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    )}

    <div className="flex-1 overflow-y-auto scrollbar-hide z-10 pb-20 relative">
      {children}
    </div>
  </div>
);

export default ScreenContainer;