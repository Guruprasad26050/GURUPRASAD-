import React from 'react';
import { ShieldCheck, Ruler, FolderOpen, FileText, Download, Mail } from 'lucide-react';
import ScreenContainer from '../ScreenContainer';
import Button from '../Button';
import { ScreenProps } from '../../types';

const DetailScreen: React.FC<ScreenProps> = ({ navigation, route }) => {
  const { product } = route.params;

  if (!product) return null;

  const handleDownload = (fileName: string) => {
    alert(`Downloading ${fileName}...\n(This is a simulation)`);
  };

  return (
    <ScreenContainer 
      title={product.code} 
      subtitle="Product Details" 
      onBack={() => navigation.goBack()}
    >
      {/* Technical Specs Header */}
      <div className="bg-[#8BC53F]/10 p-6 border-b border-green-100">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">{product.name}</h2>
        <p className="text-slate-700 text-sm leading-relaxed">{product.description}</p>
      </div>

      <div className="p-6 space-y-8">
        
        {/* Features */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center">
            <ShieldCheck size={16} className="mr-2 text-[#8BC53F]" />
            Key Features
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {product.features.map((feature, idx) => (
              <div key={idx} className="flex items-start text-sm text-slate-600 bg-white p-2 rounded border border-slate-100">
                <div className="mt-1.5 mr-3 w-1.5 h-1.5 rounded-full bg-[#8BC53F] flex-shrink-0"></div>
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* Specifications Table */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center">
            <Ruler size={16} className="mr-2 text-[#8BC53F]" />
            Technical Specs
          </h3>
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="divide-y divide-slate-100">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex text-sm">
                  <div className="w-1/3 p-3 bg-slate-50 font-medium text-slate-500 capitalize border-r border-slate-100">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </div>
                  <div className="w-2/3 p-3 font-bold text-slate-800 font-mono">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* MAS / Downloads Section */}
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center">
              <FolderOpen size={16} className="mr-2 text-[#8BC53F]" />
              Sample MAS & Documents
            </h3>
            <span className="bg-white text-xs font-bold px-2 py-1 rounded border border-slate-200 text-slate-500">
              PDF
            </span>
          </div>
          
          <div className="space-y-3">
            {product.masFiles.map((file, index) => (
              <div key={index} className="flex items-center justify-between bg-white p-3 rounded-lg border border-slate-200 shadow-sm group hover:border-[#8BC53F] transition-colors">
                <div className="flex items-center overflow-hidden">
                  <div className="bg-red-50 text-red-600 p-2 rounded mr-3 flex-shrink-0">
                    <FileText size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate pr-2">{file.name}</p>
                    <p className="text-[10px] text-slate-400">{file.date} • {file.size}</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleDownload(file.name)}
                  className="p-2 bg-slate-50 text-slate-600 rounded hover:bg-green-50 hover:text-[#8BC53F] transition-colors"
                >
                  <Download size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Request Quote Button */}
        <div className="pt-4">
          <Button 
            text="Inquire About This Product" 
            variant="primary" 
            icon={Mail}
            onClick={() => navigation.navigate('Quote', { product })} 
          />
        </div>
      </div>
    </ScreenContainer>
  );
};

export default DetailScreen;