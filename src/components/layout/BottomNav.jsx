import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Search, 
  Wallet, 
  Trophy, 
  BrainCircuit 
} from 'lucide-react';

const BottomNav = () => {
  const menuItems = [
    { icon: LayoutDashboard, path: '/' },
    { icon: Search, path: '/market' },
    { icon: BrainCircuit, path: '/ai' },
    { icon: Wallet, path: '/portfolio' },
    { icon: Trophy, path: '/paper-trading' },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface/80 backdrop-blur-2xl border-t border-border z-50 px-6 py-4">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              p-2 rounded-xl transition-all duration-300
              ${isActive ? 'text-primary bg-primary/10 shadow-[0_0_15px_rgba(0,255,157,0.2)]' : 'text-muted'}
            `}
          >
            <item.icon size={24} />
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
