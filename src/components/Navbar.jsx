import { useCart } from '../context/CartContext';
import { ShoppingCart, Watch } from 'lucide-react';

export default function Navbar() {
  const { cart } = useCart();
  return (
    <nav className="bg-slate-900 text-white p-4 flex justify-between items-center sticky top-0 z-50 shadow-2xl border-b border-slate-800">
      <div className="flex items-center gap-2 text-2xl font-black tracking-tighter ml-20">
        <Watch className="text-amber-400" />
        CHRONO<span className="text-amber-400">VAULT</span>
      </div>
      <div className="relative mr-4 bg-slate-800 p-2 rounded-full cursor-pointer hover:bg-slate-700 transition-colors">
        <ShoppingCart size={22} />
        {cart.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-amber-400 text-black text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce">
            {cart.length}
          </span>
        )}
      </div>
    </nav>
  );
}