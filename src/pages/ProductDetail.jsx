import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CheckoutModal from '../components/CheckoutModal';

export default function ProductDetail({ sidebarOpen }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, placeOrder, isDarkMode } = useCart();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const product = products?.find(p => p.id === Number(id));

  if (!product) return <div className="p-40 text-center font-black uppercase opacity-20">Accessing Vault...</div>;

  const handlePurchase = (formData) => {
    // Save order through context
    placeOrder({ 
      productName: product.name, 
      price: product.price, 
      image: product.image, 
      customer: formData 
    });

    alert("SUCCESS: Purchase Secured.");
    setIsModalOpen(false);
    
    // Tiny delay to allow Context to save to LocalStorage
    setTimeout(() => navigate('/orders'), 100);
  };

  return (
    <div className={`min-h-screen pt-32 p-10 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'} ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-950'}`}>
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
        <div className="w-full lg:w-1/2">
          <img src={product.image} className="w-full rounded-[4rem] shadow-2xl border border-slate-800/50" alt="" />
        </div>
        <div className="w-full lg:w-1/2 space-y-10">
          <h1 className="text-7xl font-black uppercase italic tracking-tighter leading-none">{product.name}</h1>
          <p className="text-5xl font-black text-amber-500 italic">${product.price?.toLocaleString()}</p>
          <div className="pt-10 border-t border-slate-800/50">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full bg-amber-500 text-slate-950 py-6 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xl hover:bg-white transition-all shadow-xl shadow-amber-500/10"
            >
              Confirm Buy Now
            </button>
          </div>
        </div>
      </div>

      <CheckoutModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onConfirm={handlePurchase} 
        isDarkMode={isDarkMode}
        total={product.price}
      />
    </div>
  );
}