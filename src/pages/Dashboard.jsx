import React from 'react';
import { useCart } from '../context/CartContext';
import { 
  BarChart3, 
  TrendingUp, 
  ShoppingBag, 
  Clock, 
  ArrowUpRight, 
  ShieldCheck 
} from 'lucide-react';

export default function Dashboard({ sidebarOpen }) {
  const { orders, isDarkMode, user, products } = useCart();
  
  // Use the role from the user object in context
  const userRole = user?.role || 'user';

  // Logic: Admin sees global stats, User sees only their personal acquisitions
  const totalSpent = orders.reduce((sum, order) => sum + (Number(order.price) || 0), 0);
  const averageOrder = orders.length > 0 ? (totalSpent / orders.length).toFixed(0) : 0;

  const cardClass = `p-8 rounded-[3rem] border transition-all duration-500 ${
    isDarkMode 
      ? 'bg-slate-950 border-slate-800 hover:border-amber-500/50' 
      : 'bg-white border-slate-100 shadow-sm hover:shadow-md'
  }`;

  return (
    <div className={`min-h-screen transition-all duration-300 p-10 pt-32 ${sidebarOpen ? 'ml-64' : 'ml-20'} ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-950'}`}>
      
      {/* Header Section */}
      <div className="mb-12">
        <h4 className="text-amber-500 font-black uppercase tracking-[0.3em] text-[10px] mb-2">
          {userRole === 'admin' ? 'Strategic Overview' : 'Personal Vault Stats'}
        </h4>
        <h1 className="text-6xl font-black uppercase italic tracking-tighter leading-none">
          {userRole === 'admin' ? 'Command Center' : 'User Dashboard'}
        </h1>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className={cardClass}>
          <ShoppingBag className="text-amber-500 mb-6" size={28} />
          <p className="text-[10px] font-black uppercase opacity-40 tracking-widest mb-1">Total Acquisitions</p>
          <p className="text-4xl font-black italic">{orders.length}</p>
        </div>

        <div className={cardClass}>
          <TrendingUp className="text-green-500 mb-6" size={28} />
          <p className="text-[10px] font-black uppercase opacity-40 tracking-widest mb-1">
            {userRole === 'admin' ? 'Global Revenue' : 'Total Investment'}
          </p>
          <p className="text-4xl font-black italic">${totalSpent.toLocaleString()}</p>
        </div>

        <div className={cardClass}>
          <BarChart3 className="text-blue-500 mb-6" size={28} />
          <p className="text-[10px] font-black uppercase opacity-40 tracking-widest mb-1">Avg. Piece Value</p>
          <p className="text-4xl font-black italic">${Number(averageOrder).toLocaleString()}</p>
        </div>

        <div className={cardClass}>
          <Clock className="text-purple-500 mb-6" size={28} />
          <p className="text-[10px] font-black uppercase opacity-40 tracking-widest mb-1">Active Session</p>
          <p className="text-4xl font-black italic">Live</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity List */}
        <div className={`${cardClass} lg:col-span-2`}>
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-black uppercase italic tracking-tighter">
                {userRole === 'admin' ? 'Global Transaction Log' : 'Recent Vault History'}
            </h3>
            <ArrowUpRight className="opacity-20" />
          </div>
          
          <div className="space-y-6">
            {orders.slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center justify-between p-5 rounded-[2rem] bg-slate-900/40 border border-slate-800/50 hover:border-amber-500/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl overflow-hidden border border-slate-800">
                    <img src={order.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-[11px] font-black uppercase italic tracking-tight">{order.productName}</p>
                    <p className="text-[9px] opacity-40 font-bold uppercase">{order.customer?.name || 'Authorized Client'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-amber-500 text-sm">${order.price?.toLocaleString()}</p>
                  <p className="text-[8px] font-black text-green-500 uppercase tracking-tighter">Secured</p>
                </div>
              </div>
            ))}
            {orders.length === 0 && (
              <p className="text-center py-10 font-black uppercase opacity-20 text-[10px] tracking-widest">No Recent Acquisitions</p>
            )}
          </div>
        </div>

        {/* Status Security Card */}
        <div className="bg-amber-500 p-10 rounded-[4rem] text-slate-950 flex flex-col justify-between shadow-2xl shadow-amber-500/20">
          <ShieldCheck size={48} strokeWidth={3} />
          <div className="my-8">
            <h3 className="text-3xl font-black uppercase italic leading-none mb-4">Vault Status: Optimized</h3>
            <p className="text-[10px] font-bold uppercase tracking-wider leading-relaxed opacity-80">
              Your Chrono Vault <span className="underline">{userRole}</span> profile is synchronized with our secure servers. All local transactions are encrypted and logged.
            </p>
          </div>
          <button className="w-full py-5 bg-slate-950 text-white rounded-[1.5rem] font-black uppercase text-[10px] tracking-widest hover:scale-[1.02] active:scale-95 transition-all">
            Refresh Security
          </button>
        </div>
      </div>
    </div>
  );
}