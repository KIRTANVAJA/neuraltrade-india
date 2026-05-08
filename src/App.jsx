import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import SplashScreen from './components/ui/SplashScreen';
import Dashboard from './pages/Dashboard';
import Market from './pages/Market';
import Portfolio from './pages/Portfolio';
import PaperTrading from './pages/PaperTrading';
import AIAssistant from './pages/AIAssistant';
import Brokers from './pages/Brokers';
import Settings from './pages/Settings';
import StockDetail from './pages/StockDetail';
import ErrorBoundary from './components/ui/ErrorBoundary';
import QuickTradeModal from './components/modals/QuickTradeModal';
import useMarketStore from './store/useMarketStore';
import { AnimatePresence } from 'framer-motion';
import { App as CapacitorApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen as CapacitorSplashScreen } from '@capacitor/splash-screen';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

function App() {
  const [loading, setLoading] = useState(true);

  // PWA Install Prompt Logic
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isQuickTradeOpen, setIsQuickTradeOpen] = useState(false);
  const updatePrices = useMarketStore(state => state.updatePrices);

  useEffect(() => {
    // Initialize Native Mobile Experience
    const initMobile = async () => {
      try {
        await StatusBar.setStyle({ style: Style.Dark });
        await StatusBar.setBackgroundColor({ color: '#020205' });
        await CapacitorSplashScreen.hide();
      } catch (err) {
        // App is likely running in a standard web browser, ignore native plugin errors
      }
    };
    initMobile();

    const interval = setInterval(() => {
      updatePrices();
    }, 5000);
    
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });

    // Global listener for quick trade
    const handleQuickTrade = () => {
      try { Haptics.impact({ style: ImpactStyle.Heavy }); } catch (e) {}
      setIsQuickTradeOpen(true);
    };
    window.addEventListener('open-quick-trade', handleQuickTrade);

    return () => {
      clearInterval(interval);
      window.removeEventListener('open-quick-trade', handleQuickTrade);
    };
  }, [updatePrices]);

  const handleInstall = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the install prompt');
        }
        setDeferredPrompt(null);
      });
    }
  };

  return (
    <div className="bg-background min-h-screen">
      <AnimatePresence>
        {loading && <SplashScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <Router>
          <MainLayout onInstall={handleInstall} showInstallBtn={!!deferredPrompt}>
            <ErrorBoundary>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/market" element={<Market />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/paper-trading" element={<PaperTrading />} />
                <Route path="/ai" element={<AIAssistant />} />
                <Route path="/brokers" element={<Brokers />} />
                <Route path="/stock/:symbol" element={<StockDetail />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </ErrorBoundary>
            <QuickTradeModal 
              isOpen={isQuickTradeOpen} 
              onClose={() => setIsQuickTradeOpen(false)} 
            />
          </MainLayout>
        </Router>
      )}
    </div>
  );
}

export default App;
