import React from 'react';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import MarketTicker from '../charts/MarketTicker';
import BackgroundParticles from '../ui/BackgroundParticles';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Download } from 'lucide-react';

const MainLayout = ({ children, onInstall, showInstallBtn }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      <BackgroundParticles />
      <div className="bg-grid fixed inset-0 z-0" />
      <div className="glow-overlay fixed inset-0 z-0 opacity-30" />
      
      <Sidebar onInstall={onInstall} showInstallBtn={showInstallBtn} />
      
      <main className="relative z-10 lg:pl-64 pb-24 lg:pb-0 min-h-screen transition-all duration-300">
        <header className="sticky top-0 z-40 bg-background/50 backdrop-blur-md border-b border-border px-6 py-4 flex items-center justify-between lg:hidden">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-xs">NT</span>
            </div>
            <h1 className="font-outfit font-bold text-lg">NexTrade</h1>
          </div>
          
          <div className="flex items-center gap-3">
            {showInstallBtn && (
              <button 
                onClick={onInstall}
                className="p-2 bg-primary/10 text-primary rounded-lg border border-primary/20 animate-pulse"
              >
                <Download size={18} />
              </button>
            )}
            <div className="w-8 h-8 bg-white/5 border border-white/10 rounded-full" />
          </div>
        </header>

        <div className="hidden lg:block border-b border-white/5 py-1">
          <MarketTicker />
        </div>
        <div className="p-4 lg:p-8 max-w-[1600px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <BottomNav />
      
      {/* Install Banner for Mobile */}
      {showInstallBtn && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="lg:hidden fixed bottom-24 left-4 right-4 z-[60] bg-primary text-black p-4 rounded-2xl flex items-center justify-between shadow-[0_20px_50px_rgba(0,255,157,0.3)]"
        >
          <div className="flex items-center gap-3">
            <Download size={24} />
            <div>
              <p className="font-bold text-sm leading-none">Install App</p>
              <p className="text-[10px] font-medium opacity-70">For the best trading experience</p>
            </div>
          </div>
          <button 
            onClick={onInstall}
            className="bg-black text-white px-4 py-2 rounded-xl text-xs font-bold"
          >
            INSTALL
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default MainLayout;
