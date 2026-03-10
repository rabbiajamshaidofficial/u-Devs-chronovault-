import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { useCart } from '../context/CartContext';
import { X, User, Mail, Lock, ShieldCheck } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, isDarkMode }) {
  const { login } = useCart();
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ ...formData, role: isAdminMode ? 'admin' : 'user' });
    onClose();
  };

  return ReactDOM.createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
      <div className={`w-full max-w-md rounded-[3rem] border p-10 transition-all ${
        isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-950'
      }`}>
        <div className="flex justify-between items-center mb-10">
          <div className={`p-4 rounded-2xl ${isAdminMode ? 'bg-amber-500' : 'bg-slate-800'}`}>
            {isAdminMode ? <ShieldCheck className="text-slate-950" /> : <User className="text-white" />}
          </div>
          <button onClick={onClose} className="opacity-40 hover:opacity-100"><X size={24} /></button>
        </div>

        <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-2">
          {isAdminMode ? 'Admin Portal' : 'Member Login'}
        </h2>
        <p className="text-[10px] font-black opacity-40 uppercase tracking-widest mb-10">Secure Authentication Required</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <User className="absolute left-4 top-4 opacity-20" size={18} />
            <input required placeholder="FULL NAME" className="w-full pl-12 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-[10px] font-black text-white outline-none focus:border-amber-500" 
              onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="relative">
            <Mail className="absolute left-4 top-4 opacity-20" size={18} />
            <input required type="email" placeholder="EMAIL ADDRESS" className="w-full pl-12 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-[10px] font-black text-white outline-none focus:border-amber-500"
              onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-4 opacity-20" size={18} />
            <input required type="password" placeholder="PASSWORD" className="w-full pl-12 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-[10px] font-black text-white outline-none focus:border-amber-500"
              onChange={e => setFormData({...formData, password: e.target.value})} />
          </div>
          <button type="submit" className="w-full py-5 bg-amber-500 text-slate-950 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-white transition-all shadow-xl shadow-amber-500/10 mt-6">
            Authorize Session
          </button>
        </form>

        <div className="mt-8 text-center border-t border-slate-800/50 pt-8">
          <button onClick={() => setIsAdminMode(!isAdminMode)} className="text-[10px] font-black uppercase tracking-widest text-amber-500 hover:underline">
            {isAdminMode ? 'Switch to Client Login' : 'Access Admin Terminal'}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}