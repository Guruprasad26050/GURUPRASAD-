import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import ScreenContainer from '../ScreenContainer';
import Button from '../Button';
import { COMPANY_INFO } from '../../constants';
import { ScreenProps } from '../../types';

const QuoteScreen: React.FC<ScreenProps> = ({ navigation, route }) => {
  const { product } = route.params;
  const [formData, setFormData] = useState({ name: '', company: '', phone: '' });

  if (!product) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Inquiry: ${product.name}`;
    const body = `I am interested in receiving the complete MAS and quotation for:
Product: ${product.name}
Code: ${product.code}

My Details:
Name: ${formData.name}
Company: ${formData.company}
Phone: ${formData.phone}`;
    
    window.open(`mailto:${COMPANY_INFO.EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
    navigation.navigate('Home');
  };

  return (
    <ScreenContainer 
      title="Inquiry" 
      subtitle={product.code} 
      onBack={() => navigation.goBack()}
    >
      <div className="p-6">
        <div className="bg-green-50 border border-green-100 rounded-xl p-4 mb-6">
          <p className="text-xs text-green-800 uppercase font-bold mb-1">You are inquiring about:</p>
          <p className="text-slate-800 font-bold text-lg">{product.name}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Name</label>
            <input 
              required 
              className="w-full p-3 mt-1 bg-white border border-slate-200 rounded-lg focus:border-[#8BC53F] outline-none transition-colors"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Your Full Name"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Company</label>
            <input 
              required 
              className="w-full p-3 mt-1 bg-white border border-slate-200 rounded-lg focus:border-[#8BC53F] outline-none transition-colors"
              value={formData.company}
              onChange={(e) => setFormData({...formData, company: e.target.value})}
              placeholder="Company Name"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Phone</label>
            <input 
              required 
              type="tel"
              className="w-full p-3 mt-1 bg-white border border-slate-200 rounded-lg focus:border-[#8BC53F] outline-none transition-colors"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="Contact Number"
            />
          </div>
          
          <div className="pt-6">
            <Button 
              text="Send Inquiry Email" 
              onClick={() => {}} // Form handles submit
              variant="primary"
              icon={Mail}
            />
          </div>
        </form>

        <p className="text-center text-xs text-slate-400 mt-6">
          This will open your default email client with a pre-filled message.
        </p>
      </div>
    </ScreenContainer>
  );
};

export default QuoteScreen;