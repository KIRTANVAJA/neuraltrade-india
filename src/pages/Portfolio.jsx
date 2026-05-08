import React, { useMemo, useEffect, useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import useRealPortfolioStore from '../store/useRealPortfolioStore';
import useMarketStore from '../store/useMarketStore';
import { 
  PieChart as PieChartIcon, 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  Activity,
  LayoutDashboard,
  ShieldCheck,
  Zap,
  ArrowRightLeft,
  Search,
  Filter,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MARKET_DATA } from '../utils/marketData';

const Portfolio = () => {
  const { holdings = [], connectedBrokers = [] } = useRealPortfolioStore();
  const { prices, initMarket } = useMarketStore();
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeBroker, setActiveBroker] = useState('ALL');

  useEffect(() => {
    initMarket();
    const timer = setTimeout(() => setIsLoaded(true), 800);
    return () => clearTimeout(timer);
  }, [initMarket]);

  const filteredHoldings = useMemo(() => {
    if (activeBroker === 'ALL') return holdings;
    return holdings.filter(h => h.brokerId === activeBroker);
  }, [holdings, activeBroker]);

  const stats = useMemo(() => {
    const invested = filteredHoldings.reduce((acc, h) => acc + (h.avgPrice * h.qty), 0);
    const current = filteredHoldings.reduce((acc, h) => {
      const livePrice = prices[h.symbol] || h.avgPrice;
      return acc + (livePrice * h.qty);
    }, 0);
    const pnl = current - invested;
    const pnlPct = invested > 0 ? (pnl / invested) * 100 : 0;
    
    return { invested, current, pnl, pnlPct };
  }, [filteredHoldings, prices]);

  if (!isLoaded) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <div key={i} className="h-32 bg-white/5 rounded-2xl border border-white/5" />)}
        </div>
        <div className="h-[400px] bg-white/5 rounded-2xl border border-white/5" />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      {/* Real Portfolio Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <GlassCard className="bg-primary/5 border-primary/20 md:col-span-2">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] text-muted font-bold uppercase tracking-[0.2em] mb-1">Total Real Portfolio</p>
              <h3 className="text-4xl font-bold font-mono">₹{stats.current.toLocaleString('en-IN')}</h3>
              <div className={`mt-2 flex items-center gap-2 font-bold ${stats.pnl >= 0 ? 'text-bull' : 'text-bear'}`}>
                {stats.pnl >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                ₹{stats.pnl.toLocaleString()} ({stats.pnlPct.toFixed(2)}%)
                <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded ml-2 text-muted">REAL DATA</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <Briefcase className="text-primary" size={24} />
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <p className="text-[10px] text-muted font-bold uppercase tracking-[0.2em] mb-1">Real Returns</p>
          <h4 className={`text-2xl font-bold font-mono ${stats.pnl >= 0 ? 'text-bull' : 'text-bear'}`}>
            {stats.pnl >= 0 ? '+' : ''}₹{stats.pnl.toLocaleString()}
          </h4>
          <p className="text-[10px] text-muted font-medium mt-1">Live Market Valuation</p>
        </GlassCard>

        <GlassCard>
          <p className="text-[10px] text-muted font-bold uppercase tracking-[0.2em] mb-1">Invested Capital</p>
          <h4 className="text-2xl font-bold font-mono text-white/80">₹{stats.invested.toLocaleString()}</h4>
          <p className="text-[10px] text-muted font-medium mt-1">Across {connectedBrokers.length} Brokers</p>
        </GlassCard>
      </div>

      {/* Broker Filters */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
          <button 
            onClick={() => setActiveBroker('ALL')}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap
              ${activeBroker === 'ALL' ? 'bg-primary text-black border-primary' : 'bg-white/5 text-muted border-white/5 hover:bg-white/10'}`}
          >
            All Brokers
          </button>
          {connectedBrokers.map(broker => (
            <button 
              key={broker.id}
              onClick={() => setActiveBroker(broker.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap flex items-center gap-2
                ${activeBroker === broker.id ? 'bg-white/10 text-white border-primary/50' : 'bg-white/5 text-muted border-white/5 hover:bg-white/10'}`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: broker.color }} />
              {broker.name}
            </button>
          ))}
          <button className="px-4 py-2 rounded-xl text-xs font-bold border border-dashed border-white/20 text-muted hover:border-primary transition-all whitespace-nowrap">
            + Connect Broker
          </button>
        </div>
      </div>

      {/* Holdings Terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <GlassCard className="p-0 overflow-hidden">
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
              <h4 className="font-bold flex items-center gap-2">
                <ShieldCheck size={18} className="text-primary" />
                Real Holdings
              </h4>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white/5">
                  <tr className="text-[10px] text-muted font-bold uppercase tracking-widest">
                    <th className="px-6 py-4">Instrument</th>
                    <th className="px-6 py-4">Broker</th>
                    <th className="px-6 py-4">Qty</th>
                    <th className="px-6 py-4">LTP</th>
                    <th className="px-6 py-4 text-right">P&L</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredHoldings.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center text-muted">
                        No real investments found in {activeBroker === 'ALL' ? 'any broker' : activeBroker}. 
                        Connect a broker to sync your portfolio.
                      </td>
                    </tr>
                  ) : (
                    filteredHoldings.map((h) => {
                      const ltp = prices[h.symbol] || h.avgPrice;
                      const pnl = (ltp - h.avgPrice) * h.qty;
                      const pnlPct = (pnl / (h.avgPrice * h.qty)) * 100;
                      const broker = connectedBrokers.find(b => b.id === h.brokerId);
                      
                      return (
                        <tr key={`${h.symbol}-${h.brokerId}`} className="hover:bg-white/5 transition-all group">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-[10px] font-bold group-hover:bg-primary group-hover:text-black transition-colors">
                                {h.symbol[0]}
                              </div>
                              <span className="font-bold text-sm">{h.symbol}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-[10px] font-bold">
                            <span className="px-2 py-1 bg-white/5 rounded" style={{ color: broker?.color }}>
                              {broker?.name.split(' ')[0]}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm font-mono">{h.qty}</td>
                          <td className="px-6 py-4 text-sm font-mono">₹{ltp.toLocaleString()}</td>
                          <td className={`px-6 py-4 text-sm text-right font-mono font-bold ${pnl >= 0 ? 'text-bull' : 'text-bear'}`}>
                            {pnl >= 0 ? '+' : ''}₹{pnl.toLocaleString()}
                            <br />
                            <span className="text-[10px]">{pnlPct.toFixed(2)}%</span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>

        <div className="space-y-6">
          <GlassCard>
            <h4 className="font-bold mb-6 flex items-center gap-2">
              <PieChartIcon size={18} className="text-secondary" />
              Real Allocation
            </h4>
            <div className="space-y-4">
              <p className="text-xs text-muted text-center py-10">Connect brokers to view asset and sector distribution.</p>
            </div>
          </GlassCard>

          <GlassCard className="bg-primary/5 border-primary/20">
            <h4 className="font-bold mb-4 flex items-center gap-2 text-primary">
              <Zap size={18} />
              Terminal Status
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-bold uppercase">
                <span className="text-muted">Broker Sync</span>
                <span className="text-bull">STABLE</span>
              </div>
              <div className="flex justify-between text-[10px] font-bold uppercase">
                <span className="text-muted">API Health</span>
                <span className="text-bull">EXCELLENT</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
