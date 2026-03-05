import { MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative mt-20 bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800 overflow-hidden">
      
      {/* FIXED WATERMARK: Reduced the gap by using tracking-tighter and manual word spacing */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none w-full text-center">
        <span className="text-[12rem] font-black text-white/[0.03] tracking-[-0.05em] uppercase leading-none">
          U&nbsp;DEVS
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        
        {/* Brand Section */}
        <div className="space-y-4">
          <div className="text-white text-2xl font-black tracking-tighter">
            CHRONO<span className="text-amber-400">VAULT</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Premium timepieces for the modern developer. Experience precision engineering and timeless luxury.
          </p>
        </div>

        {/* U Devs Internship Info */}
        <div className="space-y-4">
          <h4 className="text-white font-bold uppercase tracking-widest text-sm flex items-center justify-center md:justify-start gap-2">
            <ShieldCheck size={16} className="text-amber-400" /> Official Partner
          </h4>
          <p className="text-slate-200 font-medium italic">
            Developed for <span className="text-amber-400 underline underline-offset-4 font-bold">U Devs</span> Internship
          </p>
          <div className="inline-block px-3 py-1 border border-slate-700 rounded-full text-[10px] text-slate-500 uppercase tracking-[0.2em]">
            Verified MERN Project
          </div>
        </div>

        {/* Contact Details */}
        <div className="space-y-4">
          <h4 className="text-white font-bold uppercase tracking-widest text-sm">Contact U Devs</h4>
          <ul className="space-y-3 text-sm flex flex-col items-center md:items-start">
            <li className="flex items-center gap-3">
              <MapPin size={16} className="text-amber-400" />
              <span>Lahore, Pakistan</span>
            </li>
            <li className="flex items-center gap-3 hover:text-white transition-colors">
              <Phone size={16} className="text-amber-400" />
              <a href="tel:+923001234567">+92 300 1234567</a>
            </li>
            <li className="flex items-center gap-3 hover:text-white transition-colors">
              <Mail size={16} className="text-amber-400" />
              <a href="mailto:info@udevs.com">info@udevs.com</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-slate-500">
        <p>© 2026 ChronoVault Digital . All Rights Reserved.</p>
        <div className="flex items-center gap-2 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
          <span>POWERED BY</span>
          <span className="font-black text-white tracking-tighter">U DEVS</span>
        </div>
      </div>
    </footer>
  );
}