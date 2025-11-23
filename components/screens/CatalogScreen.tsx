import React from 'react';
import { ChevronRight, FolderOpen } from 'lucide-react';
import ScreenContainer from '../ScreenContainer';
import { PRODUCTS } from '../../constants';
import { ScreenProps } from '../../types';

const CatalogScreen: React.FC<ScreenProps> = ({ navigation, route }) => {
  const { categoryId, categoryName } = route.params;
  const categoryProducts = PRODUCTS.filter(p => p.categoryId === categoryId);

  return (
    <ScreenContainer 
      title={categoryName || 'Catalog'} 
      subtitle="Select Specification" 
      onBack={() => navigation.goBack()}
    >
      <div className="p-4 space-y-4">
        {categoryProducts.map(product => (
          <div 
            key={product.id}
            onClick={() => navigation.navigate('Detail', { product })}
            className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden cursor-pointer hover:shadow-md transition-all group"
          >
            <div className="flex">
              <div className="w-2 bg-[#8BC53F] group-hover:bg-green-600 transition-colors"></div>
              <div className="p-5 flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg">{product.name}</h4>
                    <span className="inline-block bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded mt-1">
                      {product.code}
                    </span>
                  </div>
                  <ChevronRight className="text-slate-300" />
                </div>
                <p className="text-sm text-slate-600 line-clamp-2 mb-3">{product.description}</p>
                <div className="flex items-center text-xs font-semibold text-[#5c8a2e]">
                  <FolderOpen size={14} className="mr-1" />
                  <span>Includes MAS Files</span>
                </div>
              </div>
            </div>
          </div>
        ))}
        {categoryProducts.length === 0 && (
          <div className="text-center p-8 text-slate-500">
            No products found in this category.
          </div>
        )}
      </div>
    </ScreenContainer>
  );
};

export default CatalogScreen;