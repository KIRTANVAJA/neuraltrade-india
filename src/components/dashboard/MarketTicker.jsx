import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const tickerData = [
  { symbol: 'NIFTY 50', price: '22,475.85', change: '+142.30', pct: '+0.64%', trend: 'up' },
  { symbol: 'SENSEX', price: '74,119.39', change: '+486.50', pct: '+0.66%', trend: 'up' },
  { symbol: 'BANK NIFTY', price: '47,835.80', change: '-120.45', pct: '-0.25%', trend: 'down' },
  { symbol: 'RELIANCE', price: '2,945.00', change: '+32.10', pct: '+1.10%', trend: 'up' },
  { symbol: 'TCS', price: '3,980.50', change: '-15.20', pct: '-0.38%', trend: 'down' },
  { symbol: 'BTC/INR', price: '54,23,450', change: '+1,45,200', pct: '+2.75%', trend: 'up' },
];

const MarketTicker = () => {
  return (
    <div className="w-full bg-surface/30 backdrop-blur-sm border-y border-border py-2 overflow-hidden whitespace-nowrap relative">
      <motion.div
        animate={{ x: [0, -1000] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex gap-12 items-center"
      >
        {[...tickerData, ...tickerData].map((item, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="font-bold text-xs uppercase tracking-wider">{item.symbol}</span>
            <span className="font-mono text-sm">₹{item.price}</span>
            <div className={`flex items-center gap-1 text-[11px] font-bold ${item.trend === 'up' ? 'text-bull' : 'text-bear'}`}>
              {item.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {item.change} ({item.pct})
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default MarketTicker;
