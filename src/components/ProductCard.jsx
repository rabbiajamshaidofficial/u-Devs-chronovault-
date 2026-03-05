import { useCart } from '../context/CartContext';
import { Plus, Tag } from 'lucide-react';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  // Guard clause: If for some reason product data is missing, don't crash the app
  if (!product) return null;

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-slate-100 group">
      <div className="h-72 overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Added z-index and explicit cursor to ensure the button is clickable */}
        <button 
          onClick={() => addToCart(product)}
          className="absolute bottom-6 right-6 bg-amber-400 text-black p-4 rounded-2xl opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 shadow-xl font-bold flex items-center gap-2 z-10 cursor-pointer active:scale-95"
        >
          <Plus size={20}/> ADD
        </button>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-[10px] font-bold uppercase tracking-widest">
            {product.category}
          </span>
          <div className="flex items-center text-amber-500 gap-1">
            <Tag size={12}/> 
            <span className="text-sm font-bold">${product.price}</span>
          </div>
        </div>
        <h3 className="text-xl font-bold text-slate-800 leading-tight">{product.name}</h3>
      </div>
    </div>
  );
}