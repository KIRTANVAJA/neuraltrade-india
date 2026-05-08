import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import GlassCard from '../components/ui/GlassCard';
import NeonButton from '../components/ui/NeonButton';
import AdvancedChart from '../components/charts/AdvancedChart';
import useRealPortfolioStore from '../store/useRealPortfolioStore';
import usePaperTradingStore from '../store/usePaperTradingStore';
import useMarketStore from '../store/useMarketStore';
import { 
  TrendingUp, 
  TrendingDown, 
  ArrowLeft, 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  Info,
  Briefcase,
  Bot
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MARKET_DATA } from '../utils/marketData';

const StockDetail = () => {
  const { symbol } = useParams();
  const navigate = useNavigate();
  
  const { prices, initMarket } = useMarketStore();
  const realStore = useRealPortfolioStore();
  const paperStore = usePaperTradingStore();

  const stock = useMemo(() => MARKET_DATA.find(s => s.symbol === symbol), [symbol]);
  const [qty, setQty] = useState(1);
  const [selectedBroker, setSelectedBroker] = useState(realStore.connectedBrokers[0]?.id || 'zerodha');
  const [activeTab, setActiveTab] = useState('chart');
  const [tradeMode, setTradeMode] = useState('paper'); // 'real' or 'paper'

  useEffect(() => {
    initMarket();
  }, [initMarket]);

  const livePrice = prices[symbol] || stock?.price || 0;

  // Position Info based on mode
  const position = useMemo(() => {
    if (tradeMode === 'real') {
      return realStore.holdings.find(h => h.symbol === symbol);
    }
    return paperStore.simulatedHoldings.find(h => h.symbol === symbol);
  }, [tradeMode, realStore.holdings, paperStore.simulatedHoldings, symbol]);

  const handleTrade = (type) => {
    const total = livePrice * qty;
    
    if (tradeMode === 'real') {
      const tx = {
        id: Date.now(),
        symbol,
        price: livePrice,
        qty,
        total,
        type,
        brokerId: selectedBroker,
        time: new Date().toLocaleTimeString(),
      };
      realStore.addRealTransaction(tx);
      realStore.updateRealHoldings(symbol, qty, livePrice, type, selectedBroker);
    } else {
      if (type === 'buy' && total > paperStore.virtualBalance) {
        alert("Insufficient virtual funds!");
        return;
      }
      const tx = {
        id: Date.now(),
        symbol,
        price: livePrice,
        qty,
        total,
        type,
        time: new Date().toLocaleTimeString(),
      };
      paperStore.addVirtualTransaction(tx);
      paperStore.updateSimulatedHoldings(symbol, qty, livePrice, type);
    }
  };

  if (!stock) return <div className="p-10 text-center">Stock not found</div>;

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-all text-muted hover:text-white">
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold font-outfit">{stock.symbol}</h2>
              <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] font-bold text-muted uppercase">
                {stock.market} • {stock.sector}
              </span>
            </div>
            <p className="text-muted text-sm font-medium">{stock.name}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-8 bg-white/5 px-6 py-3 rounded-2xl border border-white/5">
          <div className="text-right">
            <p className="text-[10px] text-muted font-bold uppercase tracking-widest">Live Price</p>
            <div className="flex items-center gap-2">
              <h3 className="text-2xl font-bold font-mono">₹{livePrice.toLocaleString()}</h3>
              <div className={`flex items-center text-xs font-bold ${stock.trend === 'up' ? 'text-bull' : 'text-bear'}`}>
                {stock.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {stock.change}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <GlassCard className="p-0 overflow-hidden">
            <div className="p-4 border-b border-white/5 flex gap-4">
              {['chart', 'technicals', 'fundamentals'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === tab ? 'bg-primary text-black' : 'bg-white/5 text-muted hover:text-white'}`}>
                  {tab.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="p-6">
              {activeTab === 'chart' && <div className="h-[500px]"><AdvancedChart symbol={stock.symbol} exchange={stock.market} /></div>}
              {activeTab === 'technicals' && (
                <div className="space-y-8 py-6">
                  {/* Candlestick Pattern Analysis */}
                  <div className="space-y-4">
                    <h5 className="font-bold text-sm flex items-center gap-2"><BarChart3 size={16} className="text-secondary" /> AI Candlestick Analysis</h5>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { pattern: 'Hammer', detected: true, type: 'bullish', strength: 'Strong' },
                        { pattern: 'Engulfing', detected: false, type: 'bullish', strength: '-' },
                        { pattern: 'Shooting Star', detected: false, type: 'bearish', strength: '-' },
                        { pattern: 'Doji', detected: true, type: 'neutral', strength: 'Weak' },
                      ].map((pat, i) => (
                        <div key={i} className={`p-4 rounded-xl border ${pat.detected ? (pat.type === 'bullish' ? 'bg-bull/5 border-bull/20' : pat.type === 'bearish' ? 'bg-bear/5 border-bear/20' : 'bg-secondary/5 border-secondary/20') : 'bg-white/5 border-white/5 opacity-50'}`}>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-muted">{pat.pattern}</p>
                          <p className={`font-bold mt-1 ${pat.detected ? (pat.type === 'bullish' ? 'text-bull' : pat.type === 'bearish' ? 'text-bear' : 'text-secondary') : 'text-muted'}`}>
                            {pat.detected ? 'Detected' : 'Not Found'}
                          </p>
                          <p className="text-[10px] mt-2 text-muted">{pat.strength} Signal</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Indicators */}
                  <div className="space-y-4">
                    <h5 className="font-bold text-sm flex items-center gap-2"><TrendingUp size={16} className="text-primary" /> Key Indicators (1D)</h5>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {[
                        { label: 'RSI (14)', val: '58.4', status: 'Neutral' },
                        { label: 'MACD (12,26)', val: '+12.5', status: 'Bullish' },
                        { label: 'EMA (20)', val: `₹${(livePrice * 0.98).toFixed(2)}`, status: 'Support' },
                        { label: 'SMA (50)', val: `₹${(livePrice * 0.95).toFixed(2)}`, status: 'Bullish' },
                        { label: 'Bollinger Bands', val: 'Middle Band', status: 'Neutral' },
                        { label: 'VWAP', val: `₹${(livePrice * 1.01).toFixed(2)}`, status: 'Bearish' },
                        { label: 'Fibonacci (0.618)', val: `₹${(livePrice * 0.90).toFixed(2)}`, status: 'Target' },
                        { label: 'Volume (SMA 20)', val: '2.4M', status: 'High' },
                      ].map((ind, i) => (
                        <div key={i} className="text-center p-4 bg-white/5 rounded-2xl border border-white/5">
                          <p className="text-[10px] text-muted font-bold uppercase mb-1">{ind.label}</p>
                          <p className="font-bold text-sm">{ind.val}</p>
                          <p className={`text-[10px] mt-1 font-bold ${ind.status === 'Bullish' || ind.status === 'Support' ? 'text-bull' : ind.status === 'Bearish' ? 'text-bear' : 'text-muted'}`}>{ind.status}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* OHLC Data */}
                  <div className="space-y-4">
                     <h5 className="font-bold text-sm flex items-center gap-2"><Info size={16} className="text-muted" /> Today's OHLC</h5>
                     <div className="grid grid-cols-4 gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                        <div><p className="text-[10px] text-muted font-bold uppercase">Open</p><p className="font-mono text-sm font-bold">₹{(livePrice * 0.99).toFixed(2)}</p></div>
                        <div><p className="text-[10px] text-muted font-bold uppercase">High</p><p className="font-mono text-sm font-bold text-bull">₹{(livePrice * 1.02).toFixed(2)}</p></div>
                        <div><p className="text-[10px] text-muted font-bold uppercase">Low</p><p className="font-mono text-sm font-bold text-bear">₹{(livePrice * 0.98).toFixed(2)}</p></div>
                        <div><p className="text-[10px] text-muted font-bold uppercase">Close</p><p className="font-mono text-sm font-bold">₹{livePrice.toFixed(2)}</p></div>
                     </div>
                  </div>
                </div>
              )}
            </div>
          </GlassCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard>
              <h4 className="font-bold mb-4 flex items-center gap-2"><BarChart3 size={18} className="text-primary" />Market Depth</h4>
              <div className="space-y-2 opacity-50">
                {[1,2,3,4].map(i => <div key={i} className="flex justify-between text-[10px] font-mono"><div className="flex gap-4 text-bull"><span>{livePrice - (i*0.1)}</span></div><div className="flex gap-4 text-bear"><span>{livePrice + (i*0.1)}</span></div></div>)}
              </div>
            </GlassCard>
            <GlassCard>
              <h4 className="font-bold mb-4 flex items-center gap-2 text-secondary"><Info size={18} />NexTrade Vitals</h4>
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-[10px] text-muted font-bold uppercase">Market Cap</p><p className="text-sm font-bold">₹18.4L Cr</p></div>
                <div><p className="text-[10px] text-muted font-bold uppercase">P/E Ratio</p><p className="text-sm font-bold">24.5</p></div>
              </div>
            </GlassCard>
          </div>
        </div>

        <div className="space-y-6">
          <GlassCard className="border-primary/20 bg-primary/5">
            <div className="flex justify-between items-center mb-6">
              <h4 className="font-bold">Execution Terminal</h4>
              <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
                <button onClick={() => setTradeMode('paper')} className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center gap-2 ${tradeMode === 'paper' ? 'bg-secondary text-white' : 'text-muted'}`}>
                  <Bot size={12} /> PAPER
                </button>
                <button onClick={() => setTradeMode('real')} className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center gap-2 ${tradeMode === 'real' ? 'bg-primary text-black' : 'text-muted'}`}>
                  <Briefcase size={12} /> REAL
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {tradeMode === 'real' && (
                <div className="space-y-2">
                  <p className="text-[10px] text-muted font-bold uppercase tracking-widest">Execute Through</p>
                  <div className="grid grid-cols-2 gap-2">
                    {realStore.connectedBrokers.map(b => (
                      <button key={b.id} onClick={() => setSelectedBroker(b.id)} className={`p-2 text-[10px] font-bold rounded-lg border transition-all ${selectedBroker === b.id ? 'bg-white/10 border-primary text-primary' : 'bg-white/5 border-white/10 text-muted'}`}>
                        {b.name.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase text-muted">
                  <span>Quantity</span>
                  <span>{tradeMode === 'paper' ? `Max: ${Math.floor(paperStore.virtualBalance / livePrice)}` : 'Broker Limit'}</span>
                </div>
                <input type="number" value={qty} onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))} className="input-field py-3 text-center text-lg font-bold" />
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted">Order Value</span>
                  <span className="font-bold">₹{(livePrice * qty).toLocaleString()}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => handleTrade('buy')} className={`flex-1 py-4 font-bold rounded-xl transition-all ${tradeMode === 'real' ? 'bg-primary text-black' : 'bg-bull text-white'}`}>BUY</button>
                <button onClick={() => handleTrade('sell')} className={`flex-1 py-4 font-bold rounded-xl transition-all ${tradeMode === 'real' ? 'bg-white/10 text-white' : 'bg-bear text-white'}`}>SELL</button>
              </div>
            </div>
          </GlassCard>

          {position && (
            <GlassCard className="bg-secondary/5 border-secondary/20">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                {tradeMode === 'real' ? <Briefcase size={18} className="text-primary" /> : <Bot size={18} className="text-secondary" />}
                {tradeMode.toUpperCase()} Position
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center"><span className="text-xs text-muted">Quantity</span><span className="text-sm font-bold">{position.qty} Shares</span></div>
                <div className="flex justify-between items-center"><span className="text-xs text-muted">Avg. Price</span><span className="text-sm font-bold">₹{position.avgPrice.toLocaleString()}</span></div>
              </div>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};

export default StockDetail;
