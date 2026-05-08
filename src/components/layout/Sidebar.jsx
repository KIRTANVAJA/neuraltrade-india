import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Search, 
  Wallet, 
  BrainCircuit, 
  Trophy, 
  Settings, 
  Power,
  Plus,
  Download
} from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = ({ onInstall, showInstallBtn }) => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Search, label: 'Markets', path: '/market' },
    { icon: Wallet, label: 'Portfolio', path: '/portfolio' },
    { icon: Trophy, label: 'Paper Trading', path: '/paper-trading' },
    { icon: BrainCircuit, label: 'AI Assistant', path: '/ai' },
    { icon: Plus, label: 'Add Broker', path: '/brokers' },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 bg-surface/50 backdrop-blur-xl border-r border-border z-50">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(0,255,157,0.4)]">
            <BrainCircuit className="text-black w-6 h-6" />
          </div>
          <div>
            <h1 className="font-outfit font-bold text-lg leading-none">NexTrade</h1>
            <span className="text-primary text-[10px] font-bold tracking-widest uppercase">India</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
              ${isActive 
                ? 'bg-primary/10 text-primary border border-primary/20' 
                : 'text-muted hover:text-white hover:bg-white/5'}
            `}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border space-y-2">
        {showInstallBtn && (
          <button
            onClick={onInstall}
            className="w-full flex items-center gap-3 px-4 py-3 text-primary bg-primary/5 border border-primary/10 rounded-xl hover:bg-primary/10 transition-all mb-2"
          >
            <Download size={20} />
            <span className="font-medium">Download App</span>
          </button>
        )}
        <NavLink
          to="/settings"
          className="flex items-center gap-3 px-4 py-3 text-muted hover:text-white rounded-xl transition-all"
        >
          <Settings size={20} />
          <span className="font-medium">Settings</span>
        </NavLink>
        <button className="w-full flex items-center gap-3 px-4 py-3 text-bear hover:bg-bear/5 rounded-xl transition-all">
          <Power size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
