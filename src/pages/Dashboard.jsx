import React from 'react';
import GlassCard from '../components/ui/GlassCard';
import NeonButton from '../components/ui/NeonButton';
import { 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  BrainCircuit, 
  Search, 
  ArrowUpRight,
  ChevronRight,
  Activity,
  LayoutDashboard,
  Target,
  BarChart3,
  Bot
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useMarketStore from '../store/useMarketStore';
import useRealPortfolioStore from '../store/useRealPortfolioStore';

const Dashboard = () => {
  const navigate = useNavigate();
  const { prices, initMarket } = useMarketStore();
  const { holdings, connectedBrokers } = useRealPortfolioStore();
  
  const balance = connectedBrokers.reduce((acc, b) => acc + (b.balance || 0), 0) || 124500;

  React.useEffect(() => {
    initMarket();
  }, [initMarket]);

  const handleQuickTrade = () => {
    window.dispatchEvent(new CustomEvent('open-quick-trade'));
  };

  const topGainers = [
    { symbol: 'ZOMATO', name: 'Zomato Ltd', change: '+5.12%' },
    { symbol: 'TATAMOTORS', name: 'Tata Motors', change: '+3.80%' },
    { symbol: 'SOL', name: 'Solana', change: '+5.80%' },
  ];

  return (
    <div className="space-y-8 pb-20">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold font-outfit">Trading Dashboard</h2>
          <p className="text-muted text-sm font-medium">Welcome back! Your AI portfolio is performing 2.4% above market.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleQuickTrade}
            className="flex items-center gap-2 px-6 py-2.5 bg-primary text-black font-bold rounded-xl hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,255,157,0.3)]"
          >
            <Zap size={18} /> Quick Trade
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlassCard 
          className="bg-primary/5 border-primary/20 cursor-pointer hover:bg-primary/10 transition-all"
          onClick={() => navigate('/portfolio')}
        >
          <div className="flex justify-between items-start mb-4">
            <p className="text-[10px] text-muted font-bold uppercase tracking-widest">Total Balance</p>
            <div className="p-2 bg-primary/10 rounded-lg text-primary"><LayoutDashboard size={16} /></div>
          </div>
          <h3 className="text-2xl font-bold font-mono">₹{balance.toLocaleString()}</h3>
          <div className="mt-2 text-[10px] font-bold text-bull flex items-center gap-1">
            <TrendingUp size={12} /> +₹12,450 (Today)
          </div>
        </GlassCard>

        <GlassCard 
          className="cursor-pointer hover:bg-white/5 transition-all"
          onClick={() => navigate('/paper-trading')}
        >
          <div className="flex justify-between items-start mb-4">
            <p className="text-[10px] text-muted font-bold uppercase tracking-widest">Active Positions</p>
            <div className="p-2 bg-secondary/10 rounded-lg text-secondary"><Activity size={16} /></div>
          </div>
          <h3 className="text-2xl font-bold font-mono">{holdings.length}</h3>
          <p className="mt-2 text-[10px] text-muted font-bold uppercase">Across 3 Exchanges</p>
        </GlassCard>

        <GlassCard 
          className="bg-secondary/5 border-secondary/20 cursor-pointer hover:bg-secondary/10 transition-all"
          onClick={() => navigate('/ai')}
        >
          <div className="flex justify-between items-start mb-4">
            <p className="text-[10px] text-muted font-bold uppercase tracking-widest">AI Confidence</p>
            <div className="p-2 bg-secondary/10 rounded-lg text-secondary"><BrainCircuit size={16} /></div>
          </div>
          <h3 className="text-2xl font-bold font-mono">84%</h3>
          <div className="w-full h-1.5 bg-white/5 rounded-full mt-3 overflow-hidden">
            <div className="w-[84%] h-full bg-secondary" />
          </div>
        </GlassCard>

        <GlassCard className="group">
          <div className="flex justify-between items-start mb-4">
            <p className="text-[10px] text-muted font-bold uppercase tracking-widest">Market Mood</p>
            <div className="p-2 bg-bull/10 rounded-lg text-bull"><Target size={16} /></div>
          </div>
          <h3 className="text-2xl font-bold text-bull">BULLISH</h3>
          <p className="mt-2 text-[10px] text-muted font-bold uppercase">Sentiment Score: 7.2</p>
        </GlassCard>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Market Movers */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center px-2">
            <h4 className="text-xl font-bold">Market Movers</h4>
            <button onClick={() => navigate('/market')} className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
              View All <ChevronRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topGainers.map((stock) => (
              <GlassCard 
                key={stock.symbol} 
                className="group cursor-pointer hover:border-primary/30 transition-all"
                onClick={() => navigate(`/stock/${stock.symbol}`)}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center font-bold text-xs group-hover:bg-primary group-hover:text-black transition-colors">
                      {stock.symbol[0]}
                    </div>
                    <div>
                      <h5 className="font-bold">{stock.symbol}</h5>
                      <p className="text-[10px] text-muted font-bold">{stock.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-bold">₹{prices[stock.symbol]?.toLocaleString()}</p>
                    <p className="text-[10px] text-bull font-bold">{stock.change}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Neural Insights Block */}
          <GlassCard className="bg-primary/5 border-primary/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Bot size={100} />
            </div>
            <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
              <BrainCircuit className="text-primary" />
              NexTrade Neural Insights
            </h4>
            <p className="text-sm text-white/70 max-w-xl leading-relaxed mb-6">
              Our neural network has detected a **Bullish Divergence** in the IT sector. 
              Historically, this pattern has led to an average **4.2% rally** within 10 trading days.
            </p>
            <div className="flex gap-4">
              <NeonButton 
                onClick={() => navigate('/ai')}
                className="text-xs py-2 px-6"
              >
                Full AI Analysis
              </NeonButton>
              <button 
                onClick={handleQuickTrade}
                className="text-xs font-bold text-muted hover:text-white transition-all underline decoration-primary/30"
              >
                Dismiss
              </button>
            </div>
          </GlassCard>
        </div>

        {/* Watchlist & Activity */}
        <div className="space-y-6">
          <GlassCard>
            <div className="flex justify-between items-center mb-6">
              <h4 className="font-bold">Live Watchlist</h4>
              <button onClick={() => navigate('/market')} className="p-1.5 hover:bg-white/5 rounded-lg text-muted transition-all">
                <Search size={16} />
              </button>
            </div>
            <div className="space-y-4">
              {['RELIANCE', 'TSLA', 'BTC', 'GOLD'].map((sym) => (
                <div 
                  key={sym} 
                  className="flex justify-between items-center group cursor-pointer"
                  onClick={() => navigate(`/stock/${sym}`)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-6 bg-primary/20 group-hover:bg-primary rounded-full transition-all" />
                    <span className="text-xs font-bold group-hover:text-primary transition-colors">{sym}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold font-mono">₹{prices[sym]?.toLocaleString()}</p>
                    <ArrowUpRight size={14} className="text-muted group-hover:text-primary ml-auto" />
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2.5 border border-dashed border-white/20 rounded-xl text-[10px] font-bold text-muted hover:border-primary hover:text-primary transition-all uppercase tracking-widest">
              + Add Instrument
            </button>
          </GlassCard>

          <GlassCard className="bg-secondary/5 border-secondary/20">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Activity size={18} className="text-secondary" />
              Terminal Status
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-bold">
                <span className="text-muted uppercase tracking-widest">Price Feed</span>
                <span className="text-bull flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-bull rounded-full animate-pulse" />
                  STABLE (12ms)
                </span>
              </div>
              <div className="flex justify-between text-[10px] font-bold">
                <span className="text-muted uppercase tracking-widest">Broker Sync</span>
                <span className="text-bull">ACTIVE</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
