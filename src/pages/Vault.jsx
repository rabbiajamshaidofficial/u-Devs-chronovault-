import { useCart } from '../context/CartContext';
import { Heart, ShoppingBag, Plus } from 'lucide-react';

export default function Vault({ sidebarOpen }) {
  const { wishlist, addToCart, isDarkMode } = useCart();

  return (
    <div className={`min-h-screen transition-all duration-300 p-10 pt-32 ${sidebarOpen ? 'ml-64' : 'ml-20'} ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-950'}`}>
      <h1 className="text-4xl font-black uppercase mb-2">The Vault</h1>
      <p className="text-[10px] font-black uppercase text-amber-500 tracking-[0.3em] mb-12">Your Curated Favorites</p>

      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {wishlist.map(product => (
            <div key={product.id} className={`p-6 rounded-[3rem] border ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100'}`}>
              <img src={product.image} className="w-full aspect-square object-cover rounded-[2rem] mb-6" alt="" />
              <h3 className="font-black uppercase mb-4">{product.name}</h3>
              <div className="flex justify-between items-center">
                <p className="font-black text-xl">${product.price}</p>
                <button onClick={() => addToCart(product)} className="p-4 bg-slate-950 text-white dark:bg-amber-500 dark:text-slate-950 rounded-2xl">
                  <Plus size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 opacity-20">
          <Heart size={64} className="mx-auto mb-4" />
          <p className="font-black uppercase tracking-widest">Vault is empty</p>
        </div>
      )}
    </div>
  );
}