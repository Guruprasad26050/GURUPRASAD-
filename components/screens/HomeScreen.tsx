import React from 'react';
import { Layers, Box, Ruler, Columns, ArrowLeft, ChevronRight } from 'lucide-react';
import ScreenContainer from '../ScreenContainer';
import { CATEGORIES } from '../../constants';
import { ScreenProps } from '../../types';

const HomeScreen: React.FC<ScreenProps> = ({ navigation }) => {
  return (
    <ScreenContainer title="AOCP" subtitle="Concrete Solutions" showWave={true}>
      {/* Hero Banner */}
      <div className="mx-4 mt-4 relative rounded-2xl overflow-hidden shadow-xl h-48 bg-slate-800">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/concrete-wall.png')]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#8BC53F]/90 to-teal-900/80 p-6 flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-white mb-1">Engineering Excellence</h2>
          <p className="text-green-100 text-sm mb-4">ISO 9001, 14001, 45001 Certified</p>
          <div className="flex gap-2">
             <span className="bg-white/20 text-white text-[10px] px-2 py-1 rounded backdrop-blur-sm">Sultanate of Oman</span>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="px-4 mt-6">
        <h3 className="text-slate-800 font-bold text-lg mb-4 border-l-4 border-[#8BC53F] pl-3">Product Portfolio</h3>
        <div className="grid grid-cols-1 gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigation.navigate('Catalog', { categoryId: cat.id, categoryName: cat.name })}
              className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4 active:bg-slate-50 transition-colors group"
            >
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-[#8BC53F] group-hover:bg-[#8BC53F] group-hover:text-white transition-colors">
                {cat.icon === 'cylinder' && <Layers size={24} />}
                {cat.icon === 'layers' && <ArrowLeft className="rotate-180" size={24} />}
                {cat.icon === 'box' && <Box size={24} />}
                {cat.icon === 'square' && <Ruler size={24} />}
                {cat.icon === 'beam' && <Columns size={24} />}
              </div>
              <div className="flex-1 text-left">
                <span className="font-bold text-slate-800 block">{cat.name}</span>
                <span className="text-xs text-slate-500">{cat.desc}</span>
              </div>
              <ChevronRight className="text-slate-300" size={20} />
            </button>
          ))}
        </div>
      </div>
    </ScreenContainer>
  );
};

export default HomeScreen;