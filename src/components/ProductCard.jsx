import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  if (!product) return null;

  return (
    <div 
      onClick={() => navigate(`/product/${product.id}`)}
      /* FIX: We use 'outline' and 'shadow' because they don't affect the width/height of the card */
      className="group bg-white rounded-[2.5rem] w-full max-w-[320px] transition-all duration-500 cursor-pointer flex flex-col h-full hover:shadow-2xl hover:outline hover:outline-2 hover:outline-slate-100 -outline-offset-2 active:scale-95"
    >
      <div className="aspect-square rounded-[2rem] bg-slate-50 overflow-hidden relative m-3">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        <button 
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
          className="absolute bottom-4 right-4 bg-amber-400 text-black p-4 rounded-2xl opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 shadow-xl font-black z-10"
        >
          <Plus size={20} strokeWidth={3}/>
        </button>
      </div>
      
      <div className="p-6 pt-2 flex flex-col flex-1">
        <h3 className="text-xl font-black text-slate-900 tracking-tighter mb-4">{product.name}</h3>
        <div className="mt-auto flex items-baseline gap-1">
          <span className="text-2xl font-black text-slate-950">${product.price}</span>
          <span className="text-slate-400 text-[10px] font-bold uppercase">USD</span>
        </div>
      </div>
    </div>
  );
}