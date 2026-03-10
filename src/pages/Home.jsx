import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Heart, ShoppingBag, ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home({ sidebarOpen }) {
  const { products, addToCart, toggleWishlist, wishlist, isDarkMode } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('default');

  // Safety check: (products || []) prevents the "reading filter" error
  const filteredProducts = (products || [])
    .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'low') return a.price - b.price;
      if (sortBy === 'high') return b.price - a.price;
      return 0;
    });

  return (
    <div className={`min-h-screen transition-all duration-300 p-10 pt-32 ${sidebarOpen ? 'ml-64' : 'ml-20'} ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-950'}`}>
      
      <div className="mb-12 flex flex-wrap gap-4 items-center">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30" size={18} />
          <input 
            type="text" 
            placeholder="Search by name..." 
            className={`w-full pl-12 pr-4 py-4 rounded-2xl outline-none border transition-all ${isDarkMode ? 'bg-slate-950 border-slate-800 focus:border-amber-500' : 'bg-white border-slate-100 focus:border-amber-500'}`}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select 
          className={`p-4 rounded-2xl border outline-none font-bold text-[10px] uppercase tracking-widest ${isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-950'}`}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Sort: Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredProducts.map((product) => {
          const isWishlisted = wishlist?.some(item => item.id === product.id);
          return (
            <div key={product.id} className={`group p-6 rounded-[3rem] border transition-all ${isDarkMode ? 'bg-slate-950 border-slate-800 hover:border-amber-500/50' : 'bg-white border-slate-100 shadow-sm'}`}>
              <div className="relative overflow-hidden rounded-[2.5rem] mb-6 aspect-square">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <button onClick={() => toggleWishlist(product)} className={`absolute top-4 right-4 p-3 rounded-2xl backdrop-blur-md ${isWishlisted ? 'bg-red-500 text-white' : 'bg-white/10 text-white'}`}>
                  <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
                </button>
              </div>
              
              <div className="mb-6">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-amber-500 mb-1">{product.category}</p>
                <h3 className="font-black uppercase text-sm italic">{product.name}</h3>
                <p className="text-xl font-black mt-2">${product.price.toLocaleString()}</p>
              </div>

              <div className="flex gap-3">
                <Link 
                  to={`/product/${product.id}`} 
                  className={`flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all ${
                    isDarkMode 
                      ? 'bg-white text-slate-950 hover:bg-amber-500' 
                      : 'bg-slate-950 text-white hover:bg-slate-800'
                  }`}
                >
                  View <ArrowRight size={14} />
                </Link>
                <button onClick={() => addToCart(product)} className="p-4 bg-slate-100 text-slate-950 dark:bg-slate-800 dark:text-white rounded-2xl hover:bg-amber-500 transition-colors">
                  <ShoppingBag size={20} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}