import React from 'react';
import GlassCard from './GlassCard';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center min-h-[400px] p-6">
          <GlassCard className="max-w-md text-center py-12 bg-bear/5 border-bear/20">
            <div className="w-16 h-16 bg-bear/10 text-bear rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle size={32} />
            </div>
            <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
            <p className="text-muted text-sm mb-8 leading-relaxed">
              We encountered an error while rendering this page. This might be due to unstable live market data or a connection issue.
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl mx-auto hover:bg-white/10 transition-all font-bold"
            >
              <RefreshCcw size={18} />
              Reload Page
            </button>
          </GlassCard>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
