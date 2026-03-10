import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { 
  ShoppingCart, Sun, Moon, Search, User, LogOut, Bell, Trash2, ArrowRight, X 
} from 'lucide-react';
import CheckoutModal from './CheckoutModal';
import AuthModal from './AuthModal'; // Import AuthModal

export default function Navbar({ sidebarOpen }) {
  const { 
    cart, cartTotal, isDarkMode, setIsDarkMode, placeOrder, 
    clearCart, removeFromCart, user, logout 
  } = useCart();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false); // Auth Modal State
  const [showCartDropdown, setShowCartDropdown] = useState(false);

  const handleCheckoutConfirm = (formData) => {
    const orderData = {
      productName: cart.length > 1 ? `${cart[0].name} + ${cart.length - 1} more` : cart[0].name,
      image: cart[0].image,
      price: cartTotal,
      customer: formData
    };
    placeOrder(orderData);
    clearCart();
  };

  return (
    <nav className={`fixed top-0 right-0 h-24 z-[100] transition-all duration-300 flex items-center justify-between px-10 ${
      sidebarOpen ? 'left-64' : 'left-20'
    } ${isDarkMode ? 'bg-slate-950/80 border-b border-slate-800' : 'bg-white/80 border-b border-slate-100'} backdrop-blur-md`}>
      
      {/* Search Bar */}
      <div className="relative w-96 hidden md:block">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30" size={18} />
        <input 
          type="text" 
          placeholder="SEARCH THE VAULT..." 
          className={`w-full pl-12 p-3 rounded-2xl text-[10px] font-black uppercase tracking-widest outline-none border transition-all ${
            isDarkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
          }`}
        />
      </div>

      <div className="flex items-center gap-6">
        <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-3 rounded-2xl transition-all">
          {isDarkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} />}
        </button>

        {/* Cart Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setShowCartDropdown(!showCartDropdown)}
            className="group relative p-4 bg-amber-500 rounded-2xl text-slate-950 hover:bg-white transition-all shadow-lg active:scale-95"
          >
            <ShoppingCart size={22} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-slate-950 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-amber-500">
                {cart.length}
              </span>
            )}
          </button>

          {showCartDropdown && (
            <div className={`absolute right-0 mt-4 w-80 rounded-[2rem] border shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-4 ${
              isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100'
            }`}>
              {/* Dropdown content same as previous version */}
              <div className="p-6 border-b border-slate-800/50 flex justify-between items-center">
                <h3 className="text-[10px] font-black uppercase tracking-widest">Inventory List</h3>
                <button onClick={() => setShowCartDropdown(false)}><X size={16} className="opacity-40" /></button>
              </div>
              <div className="max-h-64 overflow-y-auto p-4 space-y-3">
                {cart.length === 0 ? (
                  <p className="text-[10px] text-center py-10 opacity-40 font-black uppercase">Vault is Empty</p>
                ) : (
                  cart.map((item) => (
                    <div key={item.cartId} className="flex items-center gap-4 p-2 rounded-xl bg-slate-900/50 border border-slate-800/50">
                      <img src={item.image} className="w-12 h-12 rounded-lg object-cover" alt="" />
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-black uppercase truncate">{item.name}</p>
                        <p className="text-[10px] font-black text-amber-500">${item.price?.toLocaleString()}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.cartId)} className="text-red-500 opacity-40 hover:opacity-100">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))
                )}
              </div>
              {cart.length > 0 && (
                <div className="p-6 bg-slate-900/20 border-t border-slate-800/50">
                  <button 
                    onClick={() => { setShowCartDropdown(false); setIsModalOpen(true); }}
                    className="w-full bg-amber-500 text-slate-950 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white transition-all"
                  >
                    Proceed to Vault <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className={`h-10 w-[1px] ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'} mx-2`}></div>
        
        {/* FIX: Profile Icon Click Logic */}
        {user ? (
          <div className="flex items-center gap-4">
            <button 
              className={`w-10 h-10 rounded-full font-black text-slate-950 flex items-center justify-center ${
                user.role === 'admin' ? 'bg-amber-500 ring-2 ring-amber-500 ring-offset-2 ring-offset-slate-950' : 'bg-slate-200'
              }`}
            >
              {user.name?.charAt(0).toUpperCase()}
            </button>
            <button onClick={logout} className="text-red-500 hover:opacity-70 transition-opacity">
              <LogOut size={20} />
            </button>
          </div>
        ) : (
          <button 
            onClick={() => setIsAuthModalOpen(true)} // Opens Login Modal
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              isDarkMode ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <User size={20} />
          </button>
        )}
      </div>

      <CheckoutModal 
        isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} 
        onConfirm={handleCheckoutConfirm} isDarkMode={isDarkMode} total={cartTotal}
      />

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        isDarkMode={isDarkMode} 
      />
    </nav>
  );
}