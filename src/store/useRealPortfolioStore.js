import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// NexTrade Real Portfolio Store
// Manages real investments, connected brokers, and real-time capital.
const useRealPortfolioStore = create(
  persist(
    (set) => ({
      // Real Capital (Initially 0 or synced from brokers)
      totalCapital: 0,
      
      // Connected Broker Accounts
      connectedBrokers: [
        { id: 'zerodha', name: 'Zerodha Kite', status: 'connected', balance: 0, color: '#FF5722' },
        { id: 'groww', name: 'Groww', status: 'connected', balance: 0, color: '#00D09C' },
      ],

      // Real Holdings (Synced from brokers)
      holdings: [], 
      
      // Real Order History
      history: [],

      // Actions
      syncBrokerData: (brokerId, data) => set((state) => ({
        holdings: [...state.holdings.filter(h => h.brokerId !== brokerId), ...data.holdings],
        connectedBrokers: state.connectedBrokers.map(b => 
          b.id === brokerId ? { ...b, balance: data.balance, status: 'synced' } : b
        )
      })),

      addRealTransaction: (transaction) => set((state) => ({
        history: [transaction, ...state.history],
      })),

      updateRealHoldings: (symbol, qty, price, type, brokerId) => set((state) => {
        // Logic for updating real holdings after a real trade execution
        const existing = state.holdings.find(h => h.symbol === symbol && h.brokerId === brokerId);
        let newHoldings;

        if (type === 'buy') {
          if (existing) {
            newHoldings = state.holdings.map(h => 
              (h.symbol === symbol && h.brokerId === brokerId)
                ? { ...h, qty: h.qty + qty, avgPrice: (h.avgPrice * h.qty + price * qty) / (h.qty + qty) }
                : h
            );
          } else {
            newHoldings = [...state.holdings, { symbol, qty, avgPrice: price, brokerId }];
          }
        } else {
          newHoldings = state.holdings.map(h => 
            (h.symbol === symbol && h.brokerId === brokerId) ? { ...h, qty: h.qty - qty } : h
          ).filter(h => h.qty > 0);
        }

        return { holdings: newHoldings };
      }),

      connectBroker: (broker) => set((state) => ({
        connectedBrokers: [...state.connectedBrokers, broker]
      })),
      
      disconnectBroker: (brokerId) => set((state) => ({
        connectedBrokers: state.connectedBrokers.filter(b => b.id !== brokerId),
        holdings: state.holdings.filter(h => h.brokerId !== brokerId)
      })),
    }),
    {
      name: 'nextrade-real-portfolio',
    }
  )
);

export default useRealPortfolioStore;
