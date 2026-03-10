import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, CreditCard } from 'lucide-react';
import CheckoutModal from './CheckoutModal';

export default function Cart() {
  const { cart, removeFromCart, cartTotal, placeOrder, clearCart } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleBulkOrder = (userData) => {
    const bulkOrder = {
      id: Date.now(),
      orderId: `CV-BK-${Math.floor(Math.random() * 90000) + 10000}`,
      productName: `${cart.length} Luxury Pieces`,
      price: cartTotal,
      image: cart[0]?.image, 
      customer: userData,
      date: new Date().toLocaleDateString(),
      status: "Confirmed",
      items: [...cart]
    };

    placeOrder(bulkOrder);
    clearCart();
    setIsCheckoutOpen(false);
  };

  return (
    <div className="p-8 bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 w-80">
      <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 border-b pb-4">Your Selection</h2>
      
      <div className="space-y-4 max-h-64 overflow-y-auto mb-8 pr-2 custom-scrollbar">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-4">
            <img src={item.image} className="w-14 h-14 rounded-2xl object-cover bg-slate-50 shadow-sm" alt="" />
            <div className="flex-1">
              <h4 className="text-sm font-bold text-slate-900 leading-tight">{item.name}</h4>
              <p className="text-xs font-bold text-slate-400">${item.price.toLocaleString()}</p>
            </div>
            <button onClick={() => removeFromCart(item.id)} className="text-slate-200 hover:text-red-500 transition-colors">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="pt-6 border-t border-slate-100">
        <div className="flex justify-between items-center mb-6">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total</span>
          <span className="text-2xl font-black text-slate-950 tracking-tighter">${cartTotal.toLocaleString()}</span>
        </div>
        
        {cart.length > 0 && (
          <button 
            onClick={() => setIsCheckoutOpen(true)}
            className="w-full bg-slate-950 text-white py-5 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] hover:bg-black transition-all flex items-center justify-center gap-3 shadow-xl"
          >
            <CreditCard size={18} /> BUY ALL ({cart.length})
          </button>
        )}
      </div>

      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        onConfirm={handleBulkOrder}
      />
    </div>
  );
}