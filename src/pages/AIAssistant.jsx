import React, { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import NeonButton from '../components/ui/NeonButton';
import { 
  BrainCircuit, 
  Send, 
  Bot, 
  User, 
  ShieldAlert, 
  Lightbulb, 
  BarChart3,
  Mic,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hello! I am your NexTrade AI. How can I help you optimize your portfolio today?' },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', text: input };
    setMessages([...messages, userMsg]);
    setInput('');

    // Simulate AI Response
    setTimeout(() => {
      const responses = [
        "Based on current volatility, I suggest increasing your hedge in gold ETFs.",
        "NIFTY 50 is showing strong support at 22,200. It might be a good time to accumulate quality stocks.",
        "I've detected a high concentration of tech stocks in your portfolio. Would you like to see diversification options?",
        "RELIANCE has a bullish MACD crossover on the daily chart. Technical sentiment is strong."
      ];
      const botMsg = { role: 'bot', text: responses[Math.floor(Math.random() * responses.length)] };
      setMessages(prev => [...prev, botMsg]);
    }, 1000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-180px)]">
      {/* Chat Interface */}
      <GlassCard className="lg:col-span-2 flex flex-col p-0 overflow-hidden relative">
        <div className="p-6 border-b border-border bg-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
              <Bot size={24} />
            </div>
            <div>
              <h3 className="font-bold">NexTrade Assistant</h3>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-bull rounded-full animate-pulse" />
                <span className="text-[10px] text-muted font-bold uppercase tracking-widest">System Active</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-white/5 rounded-lg text-muted transition-all"><Mic size={20} /></button>
            <button className="p-2 hover:bg-white/5 rounded-lg text-muted transition-all"><BarChart3 size={20} /></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 
                    ${msg.role === 'user' ? 'bg-secondary/20 text-secondary' : 'bg-primary/20 text-primary'}`}>
                    {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed
                    ${msg.role === 'user' ? 'bg-secondary/10 border border-secondary/20 rounded-tr-none' : 'bg-white/5 border border-white/10 rounded-tl-none'}`}>
                    {msg.text}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="p-6 border-t border-border bg-white/5">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Ask anything about markets, stocks or your portfolio..." 
              className="input-field pr-16"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-black rounded-lg hover:scale-105 transition-all"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </GlassCard>

      {/* AI Insights Sidebar */}
      <div className="space-y-6">
        <GlassCard className="bg-secondary/5 border-secondary/20">
          <div className="flex items-center gap-3 mb-6">
            <ShieldAlert className="text-secondary" />
            <h4 className="font-bold text-lg">Risk Detection</h4>
          </div>
          <div className="space-y-4">
            <div className="p-3 bg-bear/10 border border-bear/20 rounded-xl">
              <p className="text-[10px] font-bold text-bear uppercase mb-1">Critical</p>
              <p className="text-xs text-white/80">High concentration in Adani Group stocks detected.</p>
            </div>
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
              <p className="text-[10px] font-bold text-muted uppercase mb-1">Moderate</p>
              <p className="text-xs text-white/80">Portfolio beta is 1.45 (High Volatility).</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="bg-primary/5 border-primary/20">
          <div className="flex items-center gap-3 mb-6">
            <Lightbulb className="text-primary" />
            <h4 className="font-bold text-lg">Optimization</h4>
          </div>
          <div className="space-y-4">
            <p className="text-xs text-white/70 leading-relaxed">
              Based on your risk profile, AI suggests reallocating 15% from Small-Cap to Blue-Chip stocks to reduce downside risk.
            </p>
            <NeonButton className="w-full text-xs py-2">
              Apply Recommendation
            </NeonButton>
          </div>
        </GlassCard>

        <GlassCard>
          <h4 className="font-bold mb-4">Sentiment Mood</h4>
          <div className="flex items-center gap-4">
            <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden flex">
              <div className="h-full bg-bull w-[65%]" />
              <div className="h-full bg-bear w-[35%]" />
            </div>
            <span className="text-xs font-bold text-bull">65% Bullish</span>
          </div>
          <p className="text-[10px] text-muted mt-3 font-medium">Based on 1.2M social signals and news articles.</p>
        </GlassCard>
      </div>
    </div>
  );
};

export default AIAssistant;
