import React, { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import NeonButton from '../components/ui/NeonButton';
import { 
  Plus, 
  CheckCircle2, 
  RefreshCw, 
  Link2, 
  ExternalLink,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Brokers = () => {
  const [connecting, setConnecting] = useState(null);
  const [connected, setConnected] = useState(['Zerodha']);

  const brokers = [
    { name: 'Zerodha', logo: 'Z', color: 'bg-blue-500' },
    { name: 'Groww', logo: 'G', color: 'bg-emerald-500' },
    { name: 'Upstox', logo: 'U', color: 'bg-purple-600' },
    { name: 'Angel One', logo: 'A', color: 'bg-blue-600' },
    { name: 'Dhan', logo: 'D', color: 'bg-yellow-500' },
    { name: 'Indmoney', logo: 'I', color: 'bg-black border border-white/20' },
  ];

  const handleConnect = (name) => {
    setConnecting(name);
    setTimeout(() => {
      setConnected([...connected, name]);
      setConnecting(null);
    }, 2500);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-bold font-outfit">Unified Portfolio</h2>
          <p className="text-muted mt-1">Connect all your trading accounts into one powerful dashboard.</p>
        </div>
        <div className="flex items-center gap-4 p-4 bg-primary/5 border border-primary/20 rounded-2xl">
          <ShieldCheck className="text-primary" size={24} />
          <div>
            <p className="text-xs font-bold">Bank-grade Security</p>
            <p className="text-[10px] text-muted">AES-256 Encryption active</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {brokers.map((broker) => {
          const isConnected = connected.includes(broker.name);
          const isConnecting = connecting === broker.name;

          return (
            <GlassCard key={broker.name} className={`relative overflow-hidden ${isConnected ? 'border-primary/30' : ''}`}>
              <div className="flex justify-between items-start mb-6">
                <div className={`w-12 h-12 ${broker.color} rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                  {broker.logo}
                </div>
                {isConnected ? (
                  <div className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full flex items-center gap-1">
                    <CheckCircle2 size={12} />
                    CONNECTED
                  </div>
                ) : (
                  <button className="text-muted hover:text-white transition-all"><ExternalLink size={18} /></button>
                )}
              </div>

              <h4 className="text-xl font-bold mb-2">{broker.name}</h4>
              <p className="text-xs text-muted mb-8">
                {isConnected 
                  ? 'Last synced 2 minutes ago' 
                  : 'Connect to import holdings and history automatically.'}
              </p>

              <div className="flex items-center justify-between">
                {isConnected ? (
                  <div className="flex gap-4">
                    <div>
                      <p className="text-[10px] text-muted font-bold uppercase">Holdings</p>
                      <p className="text-sm font-bold">₹2,45,000</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted font-bold uppercase">Cash</p>
                      <p className="text-sm font-bold">₹12,450</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-[10px] text-muted font-bold uppercase">
                    <Link2 size={14} />
                    API Integration
                  </div>
                )}

                <NeonButton 
                  variant={isConnected ? 'secondary' : 'primary'}
                  className={`px-4 py-2 text-xs ${isConnected ? 'bg-white/5 border-white/10' : ''}`}
                  onClick={() => !isConnected && handleConnect(broker.name)}
                  disabled={isConnecting}
                >
                  {isConnecting ? (
                    <RefreshCw size={14} className="animate-spin" />
                  ) : isConnected ? (
                    'MANAGE'
                  ) : (
                    'CONNECT'
                  )}
                </NeonButton>
              </div>

              <AnimatePresence>
                {isConnecting && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-surface/90 backdrop-blur-sm flex flex-col items-center justify-center gap-4 z-10"
                  >
                    <div className="relative">
                      <RefreshCw size={40} className="text-primary animate-spin" />
                      <div className="absolute inset-0 blur-xl bg-primary/30 animate-pulse" />
                    </div>
                    <p className="text-xs font-bold tracking-widest animate-pulse">SYNCING ASSETS...</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          );
        })}

        {/* Custom Broker Card */}
        <GlassCard className="border-dashed border-white/20 bg-transparent flex flex-col items-center justify-center p-12 group cursor-pointer hover:border-primary/50 transition-all">
          <div className="w-16 h-16 rounded-full border border-dashed border-white/20 flex items-center justify-center text-muted group-hover:text-primary group-hover:border-primary transition-all mb-4">
            <Plus size={32} />
          </div>
          <p className="font-bold text-muted group-hover:text-white transition-all text-center">Add Global Broker / Crypto Exchange</p>
        </GlassCard>
      </div>

      {/* Security Info */}
      <GlassCard className="bg-white/5 border-white/10">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="p-6 bg-primary/10 rounded-2xl">
            <Smartphone className="text-primary" size={48} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h4 className="text-xl font-bold mb-2">How we protect your data</h4>
            <p className="text-sm text-muted leading-relaxed">
              NexTrade never stores your login credentials. We use official API tokens and 256-bit encryption to sync your portfolio. 
              We only have "read-only" access by default, ensuring your funds are always safe.
            </p>
          </div>
          <NeonButton variant="secondary" className="whitespace-nowrap">
            Security Whitepaper
          </NeonButton>
        </div>
      </GlassCard>
    </div>
  );
};

export default Brokers;
