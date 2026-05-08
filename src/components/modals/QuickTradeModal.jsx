import React, { useState } from 'react';
import GlassCard from '../ui/GlassCard';
import { Search, X, Zap, ArrowRight, ShieldCheck, Bot, Briefcase } from 'lucide-react';
import useMarketStore from '../../store/useMarketStore';
import useRealPortfolioStore from '../../store/useRealPortfolioStore';
import usePaperTradingStore from '../../store/usePaperTradingStore';
import NeonButton from '../ui/NeonButton';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const QuickTradeModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { prices, searchMarket } = useMarketStore();
  
  // Stores
  const realStore = useRealPortfolioStore();
  const paperStore = usePaperTradingStore();
  
  const [tradeMode, setTradeMode] = useState('paper'); // 'real' or 'paper'
  const [query, setQuery] = useState('');
  const [selectedStock, setSelectedStock] = useState(null);
  const [qty, setQty] = useState(1);
  const [broker, setBroker] = useState('zerodha');
  const [status, setStatus] = useState('idle'); // idle, success

  const results = searchMarket(query);

  const handleTrade = (type) => {
    const price = prices[selectedStock.symbol];
    const total = price * qty;

    if (tradeMode === 'real') {
      // Logic for real trade
      const tx = {
        id: Date.now(),
        symbol: selectedStock.symbol,
        price,
        qty,
        total,
        type,
        brokerId: broker,
        time: new Date().toLocaleTimeString(),
      };
      realStore.addRealTransaction(tx);
      realStore.updateRealHoldings(selectedStock.symbol, qty, price, type, broker);
    } else {
      // Logic for paper trade
      if (type === 'buy' && total > paperStore.virtualBalance) {
        alert("Insufficient virtual funds!");
        return;
      }
      const tx = {
        id: Date.now(),
        symbol: selectedStock.symbol,
        price,
        qty,
        total,
        type,
        time: new Date().toLocaleTimeString(),
      };
      paperStore.addVirtualTransaction(tx);
      paperStore.updateSimulatedHoldings(selectedStock.symbol, qty, price, type);
    }

    setStatus('success');
    setTimeout(() => {
      setStatus('idle');
      onClose();
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose} />
      
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-xl bg-surface border border-border p-0 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
          <div className="flex items-center gap-3">
            <Zap className="text-primary" size={20} />
            <h3 className="font-bold text-lg">Instant Terminal</h3>
          </div>
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
            <button onClick={() => setTradeMode('paper')} className={`px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center gap-2 ${tradeMode === 'paper' ? 'bg-secondary text-white' : 'text-muted'}`}>
              <Bot size={12} /> PAPER
            </button>
            <button onClick={() => setTradeMode('real')} className={`px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center gap-2 ${tradeMode === 'real' ? 'bg-primary text-black' : 'text-muted'}`}>
              <Briefcase size={12} /> REAL
            </button>
          </div>
        </div>

        <div className="p-8 space-y-6">
          {status === 'idle' ? (
            <>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                <input type="text" placeholder="Search ANY stock or index..." className="input-field pl-12" value={query} onChange={(e) => { setQuery(e.target.value); setSelectedStock(null); }} />
                {query && !selectedStock && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-2xl overflow-hidden z-10 max-h-60 overflow-y-auto shadow-2xl">
                    {results.map(s => (
                      <button key={s.symbol} onClick={() => { setSelectedStock(s); setQuery(s.symbol); }} className="w-full p-4 flex justify-between items-center hover:bg-white/5 border-b border-white/5">
                        <div className="text-left"><p className="font-bold text-sm">{s.symbol}</p><p className="text-[10px] text-muted">{s.name}</p></div>
                        <p className="font-mono text-sm font-bold text-primary">₹{prices[s.symbol]}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {selectedStock && (
                <div className="space-y-6">
                  <div className="flex justify-between items-end p-4 bg-white/5 rounded-2xl border border-white/5">
                    <div>
                      <p className="text-[10px] text-muted font-bold uppercase mb-1">Market Price</p>
                      <h4 className="text-2xl font-bold font-mono">₹{prices[selectedStock.symbol]}</h4>
                    </div>
                    <button onClick={() => navigate(`/stock/${selectedStock.symbol}`)} className="text-xs font-bold text-primary flex items-center gap-1">Terminal <ArrowRight size={14} /></button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {tradeMode === 'real' && (
                      <div className="space-y-2">
                        <label className="text-[10px] text-muted font-bold uppercase">Broker</label>
                        <select className="input-field py-2 text-xs" value={broker} onChange={(e) => setBroker(e.target.value)}>
                          {realStore.connectedBrokers.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                        </select>
                      </div>
                    )}
                    <div className={`${tradeMode === 'paper' ? 'col-span-2' : ''} space-y-2`}>
                      <label className="text-[10px] text-muted font-bold uppercase block text-center">Quantity</label>
                      <input type="number" value={qty} onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))} className="input-field py-2 text-center font-bold" />
                    </div>
                  </div>

                  <div className="pt-4 flex gap-4">
                    <button onClick={() => handleTrade('buy')} className={`flex-1 py-4 font-bold rounded-xl transition-all ${tradeMode === 'real' ? 'bg-primary text-black' : 'bg-bull text-white'}`}>BUY</button>
                    <button onClick={() => handleTrade('sell')} className={`flex-1 py-4 font-bold rounded-xl transition-all ${tradeMode === 'real' ? 'bg-white/10 text-white' : 'bg-bear text-white'}`}>SELL</button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-10">
              <ShieldCheck className="mx-auto text-bull mb-6" size={48} />
              <h3 className="text-2xl font-bold mb-2">Order Executed</h3>
              <p className="text-muted text-sm">Successfully filled in {tradeMode.toUpperCase()} mode.</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default QuickTradeModal;
