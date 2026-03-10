import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Plus, Trash2, Package, LayoutGrid } from 'lucide-react';

export default function Admin({ sidebarOpen }) {
  const { products, addProduct, deleteProduct, isDarkMode } = useCart();
  const [newWatch, setNewWatch] = useState({ name: '', price: '', image: '', category: 'Luxury' });

  const handleAdd = (e) => {
    e.preventDefault();
    addProduct({ ...newWatch, price: Number(newWatch.price) });
    setNewWatch({ name: '', price: '', image: '', category: 'Luxury' });
  };

  return (
    <div className={`min-h-screen p-10 pt-32 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'} ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-950'}`}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
            <h4 className="text-amber-500 font-black uppercase tracking-[0.3em] text-[10px] mb-2">Inventory Management</h4>
            <h1 className="text-6xl font-black uppercase italic tracking-tighter leading-none">Product Control</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* ADD PRODUCT FORM */}
          <div className="lg:col-span-1">
            <div className={`p-8 rounded-[3rem] border sticky top-32 ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}>
              <div className="flex items-center gap-3 mb-8">
                <Plus className="text-amber-500" />
                <h2 className="text-xl font-black uppercase italic">Add New Asset</h2>
              </div>
              <form onSubmit={handleAdd} className="space-y-4">
                <input required placeholder="WATCH NAME" className="w-full p-4 rounded-2xl bg-slate-900 border border-slate-800 text-[10px] font-black text-white outline-none focus:border-amber-500" value={newWatch.name} onChange={e => setNewWatch({...newWatch, name: e.target.value})} />
                <input required type="number" placeholder="PRICE ($)" className="w-full p-4 rounded-2xl bg-slate-900 border border-slate-800 text-[10px] font-black text-white outline-none focus:border-amber-500" value={newWatch.price} onChange={e => setNewWatch({...newWatch, price: e.target.value})} />
                <input required placeholder="IMAGE URL" className="w-full p-4 rounded-2xl bg-slate-900 border border-slate-800 text-[10px] font-black text-white outline-none focus:border-amber-500" value={newWatch.image} onChange={e => setNewWatch({...newWatch, image: e.target.value})} />
                <button type="submit" className="w-full bg-amber-500 text-slate-950 py-5 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-white transition-all shadow-xl shadow-amber-500/10 mt-4">
                  Deploy to Store
                </button>
              </form>
            </div>
          </div>

          {/* INVENTORY LIST */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between px-6 mb-4">
                <p className="text-[10px] font-black uppercase opacity-40 tracking-widest">Current Collection ({products.length})</p>
                <LayoutGrid size={16} className="opacity-20" />
            </div>
            {products.map(product => (
              <div key={product.id} className={`p-5 rounded-[2.5rem] border flex items-center justify-between group transition-all ${isDarkMode ? 'bg-slate-950 border-slate-800 hover:border-amber-500/30' : 'bg-white border-slate-100 shadow-sm'}`}>
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden border border-slate-800 group-hover:scale-105 transition-transform">
                    <img src={product.image} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div>
                    <h3 className="font-black uppercase italic text-lg leading-none mb-1">{product.name}</h3>
                    <p className="text-amber-500 font-black text-[10px] tracking-widest">${product.price.toLocaleString()}</p>
                  </div>
                </div>
                <button onClick={() => deleteProduct(product.id)} className="p-4 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all duration-300">
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}