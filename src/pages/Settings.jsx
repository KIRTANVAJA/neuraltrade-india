import React, { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import NeonButton from '../components/ui/NeonButton';
import { 
  User, 
  Shield, 
  Bell, 
  Eye, 
  Globe, 
  Smartphone, 
  CreditCard, 
  LogOut, 
  ChevronRight,
  Download,
  Check,
  AlertCircle,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Settings = () => {
  const [activePanel, setActivePanel] = useState(null);
  const [saveStatus, setSaveStatus] = useState(false);

  const handleSave = () => {
    setSaveStatus(true);
    setTimeout(() => {
      setSaveStatus(false);
      setActivePanel(null);
    }, 1500);
  };

  const panels = {
    profile: {
      title: 'Profile Settings',
      icon: <User className="text-primary" />,
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] text-muted font-bold uppercase">Display Name</label>
            <input type="text" defaultValue="Kirtan G." className="input-field py-2" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-muted font-bold uppercase">Email Address</label>
            <input type="email" defaultValue="kirtan@nextrade.com" className="input-field py-2" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-muted font-bold uppercase">Bio</label>
            <textarea className="input-field py-2 h-24" defaultValue="Quantitative trader and AI enthusiast." />
          </div>
        </div>
      )
    },
    security: {
      title: 'Security & Auth',
      icon: <Shield className="text-secondary" />,
      content: (
        <div className="space-y-6">
          <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/5">
            <div>
              <p className="text-sm font-bold">Two-Factor Authentication</p>
              <p className="text-[10px] text-muted">Currently Active via Google Authenticator</p>
            </div>
            <div className="w-12 h-6 bg-primary/20 rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-primary rounded-full" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-muted font-bold uppercase">Current Password</label>
            <input type="password" placeholder="••••••••" className="input-field py-2" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-muted font-bold uppercase">New Password</label>
            <input type="password" placeholder="••••••••" className="input-field py-2" />
          </div>
        </div>
      )
    },
    notifications: {
      title: 'Real-time Notifications',
      icon: <Bell className="text-primary" />,
      content: (
        <div className="space-y-4">
          {[
            { label: 'Price Alerts', desc: 'When assets hit your target prices' },
            { label: 'Execution Alerts', desc: 'When orders are filled or rejected' },
            { label: 'AI Insights', desc: 'Weekly portfolio optimization reports' },
            { label: 'Market Sentiment', desc: 'Significant shifts in global mood' },
          ].map((n, i) => (
            <div key={i} className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/5">
              <div>
                <p className="text-sm font-bold">{n.label}</p>
                <p className="text-[10px] text-muted">{n.desc}</p>
              </div>
              <div className="w-12 h-6 bg-white/10 rounded-full relative cursor-pointer">
                <div className="absolute left-1 top-1 w-4 h-4 bg-muted rounded-full" />
              </div>
            </div>
          ))}
        </div>
      )
    }
  };

  const settingGroups = [
    {
      title: 'Account',
      items: [
        { id: 'profile', icon: <User size={20} />, label: 'Profile Information', desc: 'Manage your personal details and bio' },
        { id: 'security', icon: <Shield size={20} />, label: 'Security & Privacy', desc: 'Two-factor auth and password management' },
        { id: 'billing', icon: <CreditCard size={20} />, label: 'Subscription & Billing', desc: 'NexTrade Pro status and invoices' },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { id: 'notifications', icon: <Bell size={20} />, label: 'Notifications', desc: 'Price alerts and trade confirmations' },
        { id: 'appearance', icon: <Eye size={20} />, label: 'Appearance', desc: 'Dark mode, chart themes and neon accents' },
        { id: 'language', icon: <Globe size={20} />, label: 'Language & Region', desc: 'Indian market focus and INR currency' },
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="flex justify-between items-center px-2">
        <div>
          <h2 className="text-3xl font-bold font-outfit">Settings</h2>
          <p className="text-muted text-sm font-medium">Manage your NexTrade account preferences and security.</p>
        </div>
      </div>

      {/* PWA Download Card */}
      <GlassCard className="bg-primary/5 border-primary/20 flex flex-col md:flex-row items-center gap-6 p-8 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
          <Smartphone size={100} />
        </div>
        <div className="w-16 h-16 bg-primary/20 text-primary rounded-2xl flex items-center justify-center flex-shrink-0">
          <Download size={32} />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h4 className="text-xl font-bold mb-1">NexTrade Mobile</h4>
          <p className="text-sm text-muted">Install the PWA for real-time price alerts and a native app experience on your home screen.</p>
        </div>
        <NeonButton className="whitespace-nowrap px-8">
          Install App
        </NeonButton>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {settingGroups.map((group, idx) => (
          <div key={idx} className="space-y-4">
            <h5 className="text-[10px] text-muted font-bold uppercase tracking-[0.2em] px-2">{group.title}</h5>
            <div className="space-y-4">
              {group.items.map((item) => (
                <GlassCard 
                  key={item.id} 
                  className="p-4 hover:border-primary/30 transition-all cursor-pointer group"
                  onClick={() => panels[item.id] ? setActivePanel(item.id) : alert(`${item.label} coming soon!`)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-muted group-hover:text-primary transition-colors">
                        {item.icon}
                      </div>
                      <div>
                        <h6 className="text-sm font-bold">{item.label}</h6>
                        <p className="text-[10px] text-muted font-medium">{item.desc}</p>
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-muted group-hover:text-primary transition-all" />
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-8">
        <button className="flex items-center gap-2 px-6 py-3 bg-bear/10 text-bear border border-bear/20 rounded-xl hover:bg-bear hover:text-white transition-all font-bold text-sm mx-auto">
          <LogOut size={18} /> Sign Out of All Devices
        </button>
      </div>

      {/* Settings Modal */}
      <AnimatePresence>
        {activePanel && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
              onClick={() => setActivePanel(null)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-lg bg-surface border border-border p-0 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
                <div className="flex items-center gap-3">
                  {panels[activePanel].icon}
                  <h3 className="font-bold text-lg">{panels[activePanel].title}</h3>
                </div>
                <button onClick={() => setActivePanel(null)} className="p-2 hover:bg-white/10 rounded-full transition-all">
                  <X size={20} />
                </button>
              </div>

              <div className="p-8">
                {panels[activePanel].content}

                <div className="mt-10 flex gap-4">
                  <button 
                    onClick={() => setActivePanel(null)}
                    className="flex-1 py-3 text-muted hover:text-white font-bold transition-all text-sm"
                  >
                    DISCARD
                  </button>
                  <NeonButton 
                    onClick={handleSave}
                    className="flex-1"
                  >
                    {saveStatus ? <Check size={20} className="mx-auto" /> : 'SAVE CHANGES'}
                  </NeonButton>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Settings;
