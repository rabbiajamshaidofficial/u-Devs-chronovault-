import React from 'react';
import { Mail, MapPin, Phone, Github, Linkedin, Globe } from 'lucide-react';
import { useCart } from '../context/CartContext'; // FIXED IMPORT PATH

export default function Footer({ sidebarOpen }) {
  const { isDarkMode } = useCart();

  return (
    <footer className={`transition-all duration-300 border-t ${sidebarOpen ? 'ml-64' : 'ml-20'} ${isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-white border-slate-100 text-slate-500'}`}>
      <div className="max-w-7xl mx-auto px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <h2 className={`text-xl font-black italic uppercase tracking-tighter mb-4 ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>Chrono Vault</h2>
            <p className="text-[10px] font-medium leading-relaxed uppercase tracking-widest opacity-60">Curating the world's most precise instruments for the modern collector.</p>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className={`text-[9px] font-black uppercase tracking-[0.3em] mb-6 ${isDarkMode ? 'text-amber-500' : 'text-slate-950'}`}>Corporate HQ</h4>
            <div className="space-y-4 text-[9px] font-black uppercase tracking-widest">
              <div className="flex items-center gap-3"><MapPin size={14} className="text-amber-500" /> Punjab, Pakistan</div>
              <div className="flex items-center gap-3"><Phone size={14} className="text-amber-500" /> +92 300 0000000</div>
              <div className="flex items-center gap-3"><Mail size={14} className="text-amber-500" /> info@udevs.io</div>
            </div>
          </div>

          {/* Mentorship Watermark */}
          <div className="flex flex-col items-start">
             <div className="p-4 border border-amber-500/20 rounded-2xl bg-amber-500/5">
                <span className="text-amber-500 text-[10px] font-black uppercase tracking-[0.3em]">U DEVS Certified</span>
                <p className="text-[8px] opacity-50 uppercase mt-1">Official Mentorship Program</p>
             </div>
          </div>
        </div>

        {/* Final Bottom Bar */}
        <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[8px] font-black uppercase tracking-[0.4em] opacity-50">
            © 2026 Chrono Vault • Powered by <span className="text-amber-500">U DEVS</span>
          </p>
          <div className="flex gap-6">
            <Github size={16} className="cursor-pointer hover:text-amber-500 transition-colors" />
            <Linkedin size={16} className="cursor-pointer hover:text-amber-500 transition-colors" />
            <Globe size={16} className="cursor-pointer hover:text-amber-500 transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
}