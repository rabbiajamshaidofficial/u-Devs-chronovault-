import { Home, LayoutGrid, Clock, Info } from 'lucide-react';

export default function Sidebar() {
  const menu = [
    { icon: <Home />, label: "Home" },
    { icon: <LayoutGrid />, label: "Luxury" },
    { icon: <Clock />, label: "Vintage" },
    { icon: <Info />, label: "About" }
  ];

  return (
    <aside className="w-20 hover:w-64 transition-all duration-300 bg-slate-900 text-gray-400 h-screen fixed left-0 flex flex-col overflow-hidden border-r border-gray-800 z-40 group">
      <div className="flex flex-col gap-8 mt-10 ml-6">
        {menu.map((item, i) => (
          <div key={i} className="flex items-center gap-4 hover:text-white cursor-pointer whitespace-nowrap">
            <div className="min-w-[24px]">{item.icon}</div>
            {/* Added opacity-0 and group-hover:opacity-100 to hide text when closed */}
            <span className="font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}