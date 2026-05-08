import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import NeonButton from '../components/ui/NeonButton';
import { BrainCircuit, Mail, Lock, Phone, ArrowRight, Chrome } from 'lucide-react';

const Auth = () => {
  const [mode, setMode] = useState('login'); // login, signup, otp

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="bg-grid fixed inset-0 opacity-20" />
      <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] animate-pulse" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(0,255,157,0.4)]">
            <BrainCircuit size={32} className="text-black" />
          </div>
          <h1 className="text-3xl font-bold font-outfit">
            {mode === 'login' ? 'Welcome Back' : mode === 'signup' ? 'Create Account' : 'Verify Mobile'}
          </h1>
          <p className="text-muted text-sm mt-2">Enter the future of Indian trading.</p>
        </div>

        <GlassCard className="p-8 border-white/10">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            {mode === 'otp' ? (
              <div className="space-y-6">
                <div className="flex justify-between gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <input
                      key={i}
                      type="text"
                      maxLength="1"
                      className="w-full h-14 bg-white/5 border border-white/10 rounded-xl text-center text-2xl font-bold font-mono focus:border-primary focus:bg-primary/5 transition-all outline-none"
                    />
                  ))}
                </div>
                <p className="text-center text-xs text-muted">
                  Didn't receive code? <button className="text-primary hover:underline font-bold">Resend OTP</button>
                </p>
                <NeonButton className="w-full py-4 font-bold">
                  VERIFY & PROCEED
                  <ArrowRight size={20} />
                </NeonButton>
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  {mode === 'signup' && (
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                      <input type="tel" placeholder="Mobile Number" className="input-field pl-12" />
                    </div>
                  )}
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                    <input type="email" placeholder="Email Address" className="input-field pl-12" />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                    <input type="password" placeholder="Password" className="input-field pl-12" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2 cursor-pointer text-muted hover:text-white">
                    <input type="checkbox" className="w-4 h-4 rounded bg-white/5 border-white/10 accent-primary" />
                    Remember me
                  </label>
                  <button className="text-primary hover:underline font-bold">Forgot Password?</button>
                </div>

                <NeonButton className="w-full py-4 font-bold" onClick={() => mode === 'signup' && setMode('otp')}>
                  {mode === 'login' ? 'LOGIN TO DASHBOARD' : 'SEND VERIFICATION CODE'}
                  <ArrowRight size={20} />
                </NeonButton>

                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
                  <div className="relative flex justify-center text-xs uppercase"><span className="bg-surface px-2 text-muted">Or continue with</span></div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <button className="flex items-center justify-center gap-3 w-full py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all font-bold text-sm">
                    <Chrome size={20} className="text-primary" />
                    Sign in with Google
                  </button>
                </div>
              </>
            )}
          </form>
        </GlassCard>

        <p className="text-center mt-8 text-sm text-muted">
          {mode === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
          <button 
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            className="text-primary font-bold hover:underline"
          >
            {mode === 'login' ? 'Create one now' : 'Login instead'}
          </button>
        </p>
      </motion.div>
    </div>
  );
};

export default Auth;
