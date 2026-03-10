import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Package, Clock, User, MapPin, Mail, Phone, Trash2, AlertCircle, X } from 'lucide-react';

export default function Orders({ sidebarOpen }) {
  const { orders, isDarkMode, deleteOrder } = useCart();
  
  // Track which order ID is currently in the "Confirm Delete" state
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  return (
    <div className={`min-h-screen p-10 pt-32 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'} ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-950'}`}>
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-black uppercase italic tracking-tighter mb-2">Acquisition Log</h1>
            <p className="text-[10px] font-black uppercase text-amber-500 tracking-[0.3em]">Historical Vault Records</p>
          </div>
          {orders.length > 0 && (
            <div className="hidden md:block text-right">
              <p className="text-[8px] font-black uppercase opacity-40">Database Status</p>
              <p className="text-[10px] font-black uppercase text-green-500">Live Sync Active</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="text-center py-32 opacity-20 border-2 border-dashed border-slate-800 rounded-[4rem] animate-pulse">
              <Package size={64} className="mx-auto mb-4"/>
              <p className="font-black uppercase tracking-widest">No Active Records Found</p>
            </div>
          ) : (
            orders.map((order) => (
              <div 
                key={order.id} 
                className={`group p-8 rounded-[3rem] border transition-all duration-500 ${
                  confirmDeleteId === order.id 
                  ? 'border-red-500/50 bg-red-500/5' 
                  : isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100 shadow-sm'
                }`}
              >
                <div className="flex flex-col md:flex-row gap-8">
                  {/* Watch Image */}
                  <div className="relative">
                    <img src={order.image} className="w-24 h-24 rounded-3xl object-cover border border-slate-800 shadow-2xl" alt="" />
                    {confirmDeleteId === order.id && (
                      <div className="absolute inset-0 bg-red-600/20 rounded-3xl flex items-center justify-center animate-pulse">
                        <AlertCircle className="text-white" size={32} />
                      </div>
                    )}
                  </div>
                  
                  {/* Content Area */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-xl font-black uppercase italic leading-none mb-2">{order.productName}</h3>
                        <p className="text-[10px] font-black opacity-40 flex items-center gap-1">
                          <Clock size={12}/> {order.date}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <p className="text-2xl font-black text-amber-500">${order.price?.toLocaleString()}</p>
                        
                        {/* CUSTOM INLINE DELETE LOGIC */}
                        <div className="flex items-center gap-2">
                          {confirmDeleteId === order.id ? (
                            <div className="flex items-center gap-2 animate-in slide-in-from-right-4">
                              <button 
                                onClick={() => setConfirmDeleteId(null)}
                                className="p-3 rounded-2xl bg-slate-800 text-white hover:bg-slate-700 transition-all"
                              >
                                <X size={18} />
                              </button>
                              <button 
                                onClick={() => {
                                  deleteOrder(order.id);
                                  setConfirmDeleteId(null);
                                }}
                                className="px-6 py-3 rounded-2xl bg-red-600 text-white text-[10px] font-black uppercase tracking-widest hover:bg-red-500 shadow-lg shadow-red-900/20"
                              >
                                Confirm Purge
                              </button>
                            </div>
                          ) : (
                            <button 
                              onClick={() => setConfirmDeleteId(order.id)}
                              className="p-3 rounded-2xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300"
                              title="Delete Entry"
                            >
                              <Trash2 size={18} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Customer Info Grid */}
                    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-2xl border ${
                      isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black opacity-40 uppercase">Authorized Client</p>
                        <p className="text-[10px] font-black uppercase flex items-center gap-2 truncate">
                          <User size={12} className="text-amber-500 shrink-0"/> {order.customer?.name}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black opacity-40 uppercase">Communication</p>
                        <p className="text-[10px] font-black uppercase flex items-center gap-2 truncate">
                          <Mail size={12} className="text-amber-500 shrink-0"/> {order.customer?.email}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black opacity-40 uppercase">Vault Coordinates</p>
                        <p className="text-[10px] font-black uppercase flex items-center gap-2 truncate">
                          <MapPin size={12} className="text-amber-500 shrink-0"/> {order.customer?.location}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black opacity-40 uppercase">Secure Line</p>
                        <p className="text-[10px] font-black uppercase flex items-center gap-2">
                          <Phone size={12} className="text-amber-500 shrink-0"/> {order.customer?.phone}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}