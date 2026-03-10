import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { X, ShieldCheck, CheckCircle, Mail, MapPin, Phone, User } from 'lucide-react';

export default function CheckoutModal({ isOpen, onClose, onConfirm, isDarkMode, total }) {
  const [formData, setFormData] = useState({ name: '', email: '', address: '', location: '', phone: '' });
  const [isSuccess, setIsSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState('');

  useEffect(() => {
    if (isSuccess) {
      // Generates the Transaction ID seen in your reference image
      setTransactionId(Math.floor(100000000 + Math.random() * 900000000).toString());
    }
  }, [isSuccess]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // This sends data to CartContext, make sure no alert() is inside onConfirm!
    onConfirm(formData); 
    setIsSuccess(true); 
  };

  const handleClose = () => {
    setIsSuccess(false);
    onClose();
  };

  const modalContent = (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
      <div className={`w-full max-w-md overflow-hidden rounded-[3.5rem] relative border shadow-2xl transition-all duration-500 ${
        isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        
        {/* Close Button */}
        <button onClick={handleClose} className="absolute top-8 right-8 z-20 opacity-40 hover:opacity-100 transition-all">
          <X size={24} className={isDarkMode ? 'text-white' : 'text-slate-950'} />
        </button>

        {isSuccess ? (
          /* SUCCESS VIEW (MATCHES YOUR SCREENSHOT) */
          <div className="p-12 text-center animate-in fade-in zoom-in duration-500 flex flex-col items-center">
            {/* Soft Gradient Glow Background */}
            <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-blue-400/10 via-green-400/5 to-transparent blur-3xl -z-10" />
            
            {/* The Animated Checkmark */}
            <div className="relative w-32 h-32 mb-8">
              <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-10" />
              <div className="relative w-full h-full bg-white rounded-full shadow-xl flex items-center justify-center border-8 border-slate-50">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle size={44} className="text-white" />
                </div>
              </div>
              {/* Confetti-style dots */}
              <div className="absolute -top-4 left-4 w-3 h-3 bg-blue-400 rounded-full animate-bounce" />
              <div className="absolute top-12 -right-4 w-2 h-2 bg-amber-400 rounded-full" />
              <div className="absolute bottom-4 -left-4 w-3 h-3 bg-red-400 rounded-full" />
            </div>

            <h2 className={`text-3xl font-black mb-3 tracking-tight leading-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Your order has been accepted
            </h2>
            
            <p className="text-slate-500 text-sm font-bold mb-10 uppercase tracking-widest opacity-60">
              Transaction ID: {transactionId}
            </p>

            <button 
              onClick={handleClose}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-3xl font-black uppercase tracking-widest transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-orange-500/20"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          /* FORM VIEW */
          <div className="p-10">
            <div className="mb-10 text-center">
              <h2 className={`text-3xl font-black uppercase italic tracking-tighter ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Finalize Order
              </h2>
              <div className="h-1 w-12 bg-amber-500 mx-auto mt-2 rounded-full" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-4">
                <div className="relative group">
                   <User className="absolute left-4 top-4 opacity-20 group-focus-within:opacity-100 transition-opacity" size={18}/>
                   <input required placeholder="FULL NAME" className="w-full pl-12 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-white outline-none focus:border-amber-500 text-[10px] font-black transition-all" onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="relative group">
                   <Mail className="absolute left-4 top-4 opacity-20 group-focus-within:opacity-100 transition-opacity" size={18}/>
                   <input required type="email" placeholder="EMAIL ADDRESS" className="w-full pl-12 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-white outline-none focus:border-amber-500 text-[10px] font-black transition-all" onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="relative group">
                   <MapPin className="absolute left-4 top-4 opacity-20 group-focus-within:opacity-100 transition-opacity" size={18}/>
                   <input required placeholder="STREET ADDRESS" className="w-full pl-12 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-white outline-none focus:border-amber-500 text-[10px] font-black transition-all" onChange={(e) => setFormData({...formData, address: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="CITY" className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-white outline-none focus:border-amber-500 text-[10px] font-black transition-all" onChange={(e) => setFormData({...formData, location: e.target.value})} />
                  <input required placeholder="PHONE" className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-white outline-none focus:border-amber-500 text-[10px] font-black transition-all" onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>
              
              <div className="pt-8 border-t border-slate-800/50 mt-8">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-black uppercase opacity-40 tracking-[0.2em]">Total Amount</span>
                  <span className="text-3xl font-black text-amber-500">${total?.toLocaleString()}</span>
                </div>
                <button type="submit" className="w-full bg-amber-500 text-slate-950 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-white transition-all shadow-xl shadow-amber-500/10 flex items-center justify-center gap-3">
                  <ShieldCheck size={20} /> Secure Acquisition
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );

  return ReactDOM.createPortal(modalContent, document.body);
}