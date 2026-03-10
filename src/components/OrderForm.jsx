import React, { useState } from 'react';
import { X, PackageCheck } from 'lucide-react';

export default function OrderForm({ onSubmit, onCancel, total, isDarkMode }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    phone: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputClass = `w-full p-4 rounded-2xl border outline-none transition-all text-sm font-bold ${
    isDarkMode 
      ? 'bg-slate-800 border-slate-700 text-white focus:border-amber-500' 
      : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-500'
  }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex justify-between items-center mb-6">
        <p className="text-[10px] font-black uppercase tracking-widest opacity-50">Secure Transaction</p>
        <button type="button" onClick={onCancel} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
          <X size={20} />
        </button>
      </div>

      <div className="space-y-4">
        <input 
          required
          type="text" 
          placeholder="FULL NAME"
          className={inputClass}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
        <input 
          required
          type="email" 
          placeholder="EMAIL ADDRESS"
          className={inputClass}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
        <input 
          required
          type="text" 
          placeholder="SHIPPING ADDRESS"
          className={inputClass}
          onChange={(e) => setFormData({...formData, address: e.target.value})}
        />
        <input 
          required
          type="tel" 
          placeholder="PHONE NUMBER"
          className={inputClass}
          onChange={(e) => setFormData({...formData, phone: e.target.value})}
        />
      </div>

      <div className="pt-6 border-t border-slate-100 dark:border-slate-800 mt-6">
        <div className="flex justify-between mb-6">
          <span className="text-[10px] font-black uppercase opacity-50">Total Investment</span>
          <span className="font-black italic text-amber-500">${total?.toLocaleString()}</span>
        </div>
        
        <button 
          type="submit"
          className="w-full bg-amber-500 text-slate-950 py-5 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-amber-500/20"
        >
          <PackageCheck size={20} /> Confirm Purchase
        </button>
      </div>
    </form>
  );
}