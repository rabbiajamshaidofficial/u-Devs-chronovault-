import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { 
  Home, 
  LayoutDashboard, 
  Shield, 
  History, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  User as UserIcon
} from 'lucide-react';

export default function Sidebar({ isOpen, setIsOpen }) {
  const { isDarkMode, user, logout } = useCart();
  const location = useLocation();

  // Navigation Logic based on User Role
  const menuItems = [
    { name: 'Home', path: '/', icon: Home, show: true },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, show: true },
    // Only show "The Vault" to standard users (not admins)
    { name: 'The Vault', path: '/vault', icon: Shield, show: user?.role !== 'admin' },
    { name: 'Orders', path: '/orders', icon: History, show: true },
    // Only show "Admin Control" to Admins
    { name: 'Admin', path: '/admin', icon: Shield, show: user?.role === 'admin' },
  ];

  return (
    <aside className={`fixed left-0 top-0 h-screen transition-all duration-300 z-[150] border-r ${
      isOpen ? 'w-64' : 'w-20'
    } ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100'}`}>
      
      {/* Sidebar Toggle Handle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -right-3 top-10 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center text-slate-900 shadow-lg hover:scale-110 transition-transform"
      >
        {isOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      <div className="flex flex-col h-full p-4">
        {/* Logo Section */}
        <div className="mb-10 flex items-center gap-3 px-2">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex-shrink-0 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Shield className="text-slate-950" size={20} />
          </div>
          {isOpen && (
            <div className="overflow-hidden">
              <h1 className={`font-black uppercase italic tracking-tighter leading-none ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
                Chrono
              </h1>
              <p className="text-[8px] font-black uppercase text-amber-500 tracking-[0.2em]">Vault</p>
            </div>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => item.show && (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 p-4 rounded-2xl transition-all group ${
                location.pathname === item.path 
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/10' 
                  : `hover:bg-amber-500/10 ${isDarkMode ? 'text-slate-400 hover:text-amber-500' : 'text-slate-600 hover:text-amber-500'}`
              }`}
            >
              <item.icon size={20} className={location.pathname === item.path ? '' : 'group-hover:scale-110 transition-transform'} />
              {isOpen && (
                <span className="text-[10px] uppercase font-black tracking-[0.15em]">
                  {item.name}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Bottom User Section */}
        <div className="pt-4 border-t border-slate-800/50 space-y-2">
          {user ? (
            <button 
              onClick={logout}
              className={`w-full flex items-center gap-4 p-4 text-red-500 hover:bg-red-500/10 rounded-2xl transition-all`}
            >
              <LogOut size={20} />
              {isOpen && <span className="text-[10px] uppercase font-black tracking-widest text-left">Secure Logout</span>}
            </button>
          ) : (
            <div className={`flex items-center gap-4 p-4 opacity-40 ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
              <UserIcon size={20} />
              {isOpen && <span className="text-[10px] uppercase font-black tracking-widest">Guest Access</span>}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}