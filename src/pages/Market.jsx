import React, { useState, useMemo } from 'react';
import GlassCard from '../components/ui/GlassCard';
import { 
  Search, 
  Filter, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  ChevronRight,
  Zap,
  Globe,
  Coins,
  LayoutDashboard
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MARKETS, MARKET_DATA } from '../utils/marketData';
import useMarketStore from '../store/useMarketStore';

const Market = () => {
  const navigate = useNavigate();
  const { prices, initMarket } = useMarketStore();
  const [search, setSearch] = useState('');
  const [activeMarket, setActiveMarket] = useState('ALL');

  React.useEffect(() => {
    initMarket();
  }, [initMarket]);

  const filteredStocks = useMemo(() => {
    return MARKET_DATA.filter(s => {
      const matchesSearch = s.symbol.toLowerCase().includes(search.toLowerCase()) || 
                           s.name.toLowerCase().includes(search.toLowerCase());
      const matchesMarket = activeMarket === 'ALL' || s.market === activeMarket;
      return matchesSearch && matchesMarket;
    });
  }, [search, activeMarket]);

  const handleQuickTrade = (e) => {
    e.stopPropagation();
    window.dispatchEvent(new CustomEvent('open-quick-trade'));
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="w-full md:w-auto">
          <h2 className="text-3xl font-bold font-outfit">Market Explorer</h2>
          <p className="text-muted text-sm font-medium">Real-time price feed from 5+ global exchanges.</p>
        </div>
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto items-center">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search stocks, indices, crypto..." 
              className="input-field pl-12"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-muted hover:text-white transition-all text-xs font-bold w-full md:w-auto justify-center">
            <Filter size={16} /> Filters
          </button>
        </div>
      </div>

      {/* Market Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
        {MARKETS.map(m => (
          <button
            key={m.id}
            onClick={() => setActiveMarket(m.id)}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border
              ${activeMarket === m.id ? 'bg-primary text-black border-primary' : 'bg-white/5 text-muted border-white/5 hover:bg-white/10'}`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Stocks Table */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 border-b border-white/5">
              <tr className="text-[10px] text-muted font-bold uppercase tracking-widest">
                <th className="px-6 py-4">Instrument</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Change</th>
                <th className="px-6 py-4">Market Cap</th>
                <th className="px-6 py-4">Exchange</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredStocks.map((stock) => (
                <motion.tr 
                  key={stock.symbol}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={() => navigate(`/stock/${stock.symbol}`)}
                  className="hover:bg-white/5 transition-all cursor-pointer group"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center font-bold text-xs group-hover:bg-primary group-hover:text-black transition-colors">
                        {stock.symbol[0]}
                      </div>
                      <div>
                        <h5 className="font-bold text-sm">{stock.symbol}</h5>
                        <p className="text-[10px] text-muted font-bold uppercase">{stock.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-sm font-mono font-bold text-white group-hover:text-primary transition-colors">
                      ₹{(prices[stock.symbol] || stock.price).toLocaleString()}
                    </p>
                  </td>
                  <td className="px-6 py-5">
                    <div className={`flex items-center gap-1 text-[10px] font-bold ${stock.trend === 'up' ? 'text-bull' : 'text-bear'}`}>
                      {stock.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {stock.change}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-[10px] text-muted font-bold">₹{(Math.random() * 50 + 10).toFixed(1)}L Cr</p>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-[10px] bg-white/5 px-2 py-1 rounded font-bold text-muted uppercase">
                      {stock.market}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={handleQuickTrade}
                        className="p-2 bg-primary/10 text-primary rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-black"
                        title="Quick Trade"
                      >
                        <Zap size={14} />
                      </button>
                      <ChevronRight size={18} className="text-muted group-hover:text-primary transition-all" />
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Market Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="bg-bull/5 border-bull/20">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp size={20} className="text-bull" />
            <h4 className="font-bold text-sm">Top Gainer</h4>
          </div>
          <div className="flex justify-between items-end">
            <div>
              <p className="text-xl font-bold font-mono">ZOMATO</p>
              <p className="text-[10px] text-bull font-bold">+5.12% Today</p>
            </div>
            <ArrowUpRight size={32} className="text-bull opacity-20" />
          </div>
        </GlassCard>

        <GlassCard className="bg-bear/5 border-bear/20">
          <div className="flex items-center gap-3 mb-4">
            <TrendingDown size={20} className="text-bear" />
            <h4 className="font-bold text-sm">Top Loser</h4>
          </div>
          <div className="flex justify-between items-end">
            <div>
              <p className="text-xl font-bold font-mono">TCS</p>
              <p className="text-[10px] text-bear font-bold">-2.45% Today</p>
            </div>
            <Activity size={32} className="text-bear opacity-20" />
          </div>
        </GlassCard>

        <GlassCard className="bg-secondary/5 border-secondary/20">
          <div className="flex items-center gap-3 mb-4">
            <Globe size={20} className="text-secondary" />
            <h4 className="font-bold text-sm">Global Sentiment</h4>
          </div>
          <div className="flex justify-between items-end">
            <div>
              <p className="text-xl font-bold font-mono">BULLISH</p>
              <p className="text-[10px] text-secondary font-bold">Confidence: 74%</p>
            </div>
            <LayoutDashboard size={32} className="text-secondary opacity-20" />
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Market;
