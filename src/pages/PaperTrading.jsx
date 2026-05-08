import React, { useState, useEffect, useMemo } from 'react';
import GlassCard from '../components/ui/GlassCard';
import NeonButton from '../components/ui/NeonButton';
import usePaperTradingStore from '../store/usePaperTradingStore';
import useMarketStore from '../store/useMarketStore';
import { 
  Trophy, 
  TrendingUp, 
  TrendingDown, 
  History, 
  Search,
  Zap,
  Target,
  Filter,
  CheckCircle2,
  XCircle,
  Globe,
  Coins,
  Bot
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MARKETS, MARKET_DATA } from '../utils/marketData';

const PaperTrading = () => {
  const { 
    virtualBalance, 
    simulatedHoldings, 
    virtualHistory, 
    addVirtualTransaction, 
    updateSimulatedHoldings 
  } = usePaperTradingStore();
  
  const { prices, initMarket } = useMarketStore();
  
  const [activeTab, setActiveTab] = useState('trade');
  const [activeMarket, setActiveMarket] = useState('ALL');
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState({ show: false, type: '', stock: null, status: 'idle', message: '' });
  const [tradeQty, setTradeQty] = useState(1);

  useEffect(() => {
    initMarket();
  }, [initMarket]);

  const filteredAssets = useMemo(() => {
    return MARKET_DATA.filter(asset => {
      const matchesMarket = activeMarket === 'ALL' || asset.market === activeMarket;
      const matchesSearch = asset.symbol.toLowerCase().includes(search.toLowerCase()) || 
                           asset.name.toLowerCase().includes(search.toLowerCase());
      return matchesMarket && matchesSearch;
    });
  }, [activeMarket, search]);

  const handleTrade = (type, stock) => {
    const price = prices[stock.symbol] || stock.price;
    const qty = parseInt(tradeQty) || 1;
    const total = price * qty;

    if (type === 'buy') {
      if (total > virtualBalance) {
        setModal({ show: true, type: 'error', message: 'Insufficient virtual funds!', status: 'error' });
        return;
      }
      setModal({ show: true, type: 'buy', stock, status: 'confirm' });
    } else {
      const holding = simulatedHoldings.find(h => h.symbol === stock.symbol);
      if (!holding || holding.qty < qty) {
        setModal({ show: true, type: 'error', message: `Insufficient holdings!`, status: 'error' });
        return;
      }
      setModal({ show: true, type: 'sell', stock, status: 'confirm' });
    }
  };

  const confirmTrade = () => {
    const { type, stock } = modal;
    const price = prices[stock.symbol] || stock.price;
    const qty = parseInt(tradeQty) || 1;
    const total = price * qty;

    const transaction = {
      id: Date.now(),
      symbol: stock.symbol,
      price,
      qty,
      total,
      type,
      time: new Date().toLocaleTimeString(),
    };

    addVirtualTransaction(transaction);
    updateSimulatedHoldings(stock.symbol, qty, price, type);
    
    setModal({ ...modal, status: 'success', message: `Virtual order filled at ₹${price.toLocaleString()}` });
    setTimeout(() => setModal({ ...modal, show: false }), 1500);
  };

  const calculatePNL = (holding) => {
    const currentPrice = prices[holding.symbol] || holding.avgPrice;
    const pnl = (currentPrice - holding.avgPrice) * holding.qty;
    const pnlPct = ((currentPrice - holding.avgPrice) / holding.avgPrice) * 100;
    return { pnl, pnlPct, currentPrice };
  };

  const totalPNL = simulatedHoldings.reduce((acc, h) => acc + calculatePNL(h).pnl, 0);

  return (
    <div className="space-y-8 relative pb-20">
      {/* Paper Trading Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 flex flex-col md:flex-row justify-between items-center gap-6 bg-secondary/5 border-secondary/20">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-secondary text-white rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              <Bot size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-bold font-outfit">Virtual Sandbox</h2>
              <p className="text-muted text-sm font-medium">Practice with ₹10,00,000 virtual capital.</p>
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-[10px] text-muted font-bold uppercase tracking-widest">Virtual Balance</p>
            <h3 className="text-3xl font-bold font-mono text-white">₹{virtualBalance.toLocaleString('en-IN')}</h3>
            <div className={`text-xs font-bold mt-1 ${totalPNL >= 0 ? 'text-bull' : 'text-bear'}`}>
              Virtual P&L: {totalPNL >= 0 ? '+' : ''}₹{totalPNL.toLocaleString()}
            </div>
          </div>
        </GlassCard>

        <GlassCard className="bg-primary/5 border-primary/20">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="text-primary" size={20} />
            <h4 className="font-bold">Paper Rank</h4>
          </div>
          <div className="flex justify-between items-end">
            <div>
              <p className="text-xl font-bold text-primary">#1,245</p>
              <p className="text-[10px] text-muted uppercase tracking-widest font-bold">Top 12% globally</p>
            </div>
            <Zap className="text-muted opacity-20" size={40} />
          </div>
        </GlassCard>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-border">
        {['trade', 'positions', 'history'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-bold text-sm uppercase tracking-widest transition-all relative
              ${activeTab === tab ? 'text-primary' : 'text-muted hover:text-white'}`}
          >
            {tab}
            {activeTab === tab && (
              <motion.div layoutId="paperTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'trade' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                <input 
                  type="text" 
                  placeholder="Search assets to practice trading..." 
                  className="input-field pl-12"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 scrollbar-hide">
                {MARKETS.map(m => (
                  <button
                    key={m.id}
                    onClick={() => setActiveMarket(m.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-all
                      ${activeMarket === m.id ? 'bg-primary text-black border-primary' : 'bg-white/5 text-muted border-white/5'}`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredAssets.map((asset) => (
                <GlassCard key={asset.symbol} className="p-5 group hover:border-primary/30">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center font-bold text-xs">
                        {asset.symbol[0]}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold font-mono group-hover:text-primary transition-colors">{asset.symbol}</h4>
                        <p className="text-[10px] text-muted font-bold uppercase">{asset.market}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-mono font-bold">₹{(prices[asset.symbol] || asset.price).toLocaleString()}</p>
                      <p className={`text-[10px] font-bold ${asset.trend === 'up' ? 'text-bull' : 'text-bear'}`}>{asset.change}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <input 
                      type="number" 
                      min="1" 
                      defaultValue="1"
                      onChange={(e) => setTradeQty(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-center outline-none focus:border-primary/50"
                    />
                    <div className="flex gap-2">
                      <button onClick={() => handleTrade('buy', asset)} className="flex-1 py-2 bg-bull/10 text-bull border border-bull/20 rounded-lg font-bold text-xs hover:bg-bull hover:text-black transition-all">PAPER BUY</button>
                      <button onClick={() => handleTrade('sell', asset)} className="flex-1 py-2 bg-bear/10 text-bear border border-bear/20 rounded-lg font-bold text-xs hover:bg-bear hover:text-white transition-all">PAPER SELL</button>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'positions' && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            {simulatedHoldings.length === 0 ? (
              <GlassCard className="text-center py-24 border-dashed border-white/10">
                <Globe className="mx-auto text-muted mb-4" size={32} />
                <p className="text-muted text-sm font-bold uppercase tracking-widest">No active simulations</p>
              </GlassCard>
            ) : (
              simulatedHoldings.map((holding) => {
                const { pnl, pnlPct, currentPrice } = calculatePNL(holding);
                return (
                  <GlassCard key={holding.symbol} className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center font-bold text-secondary">{holding.symbol[0]}</div>
                      <div>
                        <h5 className="font-bold">{holding.symbol}</h5>
                        <p className="text-[10px] text-muted font-bold uppercase">{holding.qty} Virtual Shares</p>
                      </div>
                    </div>
                    <div className="flex gap-12 text-center">
                      <div>
                        <p className="text-[10px] text-muted font-bold uppercase">Market Price</p>
                        <p className="font-mono font-bold">₹{currentPrice.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-muted font-bold uppercase">Virtual P&L</p>
                        <p className={`font-mono font-bold ${pnl >= 0 ? 'text-bull' : 'text-bear'}`}>
                          {pnl >= 0 ? '+' : ''}₹{pnl.toLocaleString()} ({pnlPct.toFixed(2)}%)
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        setTradeQty(holding.qty);
                        handleTrade('sell', MARKET_DATA.find(a => a.symbol === holding.symbol));
                      }}
                      className="px-6 py-2 bg-white/5 rounded-lg text-xs font-bold hover:bg-bear hover:text-white transition-all border border-white/5"
                    >
                      EXIT PRACTICE
                    </button>
                  </GlassCard>
                );
              })
            )}
          </motion.div>
        )}

        {activeTab === 'history' && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <GlassCard className="p-0 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-white/5 border-b border-white/5">
                  <tr className="text-[10px] text-muted font-bold uppercase tracking-widest">
                    <th className="px-6 py-4">Symbol</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Execution Price</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {virtualHistory.map((tx) => (
                    <tr key={tx.id} className="text-xs hover:bg-white/5">
                      <td className="px-6 py-4 font-bold">{tx.symbol}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded font-bold ${tx.type === 'buy' ? 'bg-bull/10 text-bull' : 'bg-bear/10 text-bear'}`}>{tx.type.toUpperCase()}</span>
                      </td>
                      <td className="px-6 py-4 font-mono">₹{tx.price.toLocaleString()}</td>
                      <td className="px-6 py-4 text-bull font-bold">VIRTUAL FILLED</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Virtual Trade Modal */}
      <AnimatePresence>
        {modal.show && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setModal({ ...modal, show: false })} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-md bg-surface border border-border p-8 rounded-3xl shadow-2xl">
              {modal.status === 'confirm' ? (
                <div className="space-y-6 text-center">
                  <Zap className="mx-auto text-primary" size={32} />
                  <h3 className="text-xl font-bold">Confirm Practice {modal.type.toUpperCase()}</h3>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-xs text-muted mb-1">Simulated Value</p>
                    <p className="text-2xl font-bold font-mono text-primary">₹{((prices[modal.stock.symbol] || modal.stock.price) * tradeQty).toLocaleString()}</p>
                  </div>
                  <div className="flex gap-4">
                    <button onClick={() => setModal({ ...modal, show: false })} className="flex-1 py-3 text-muted font-bold text-xs">CANCEL</button>
                    <NeonButton onClick={confirmTrade} className="flex-1">EXECUTE VIRTUAL</NeonButton>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  {modal.status === 'success' ? <CheckCircle2 className="mx-auto text-bull mb-4" size={48} /> : <XCircle className="mx-auto text-bear mb-4" size={48} />}
                  <h3 className="text-xl font-bold mb-2">{modal.status === 'success' ? 'Order Filled' : 'Order Rejected'}</h3>
                  <p className="text-muted text-sm leading-relaxed">{modal.message}</p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PaperTrading;
