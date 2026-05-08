import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// NexTrade Paper Trading Store
// Manages virtual balance (₹10,00,000), simulated holdings, and practice trading history.
const usePaperTradingStore = create(
  persist(
    (set) => ({
      // Virtual Balance
      virtualBalance: 1000000,
      
      // Simulated Holdings
      simulatedHoldings: [], 
      
      // Virtual Order History
      virtualHistory: [],

      // Actions
      addVirtualTransaction: (transaction) => set((state) => ({
        virtualHistory: [transaction, ...state.virtualHistory],
        virtualBalance: transaction.type === 'buy' 
          ? state.virtualBalance - transaction.total 
          : state.virtualBalance + transaction.total,
      })),

      updateSimulatedHoldings: (symbol, qty, price, type) => set((state) => {
        const existing = state.simulatedHoldings.find(h => h.symbol === symbol);
        let newHoldings;

        if (type === 'buy') {
          if (existing) {
            newHoldings = state.simulatedHoldings.map(h => 
              (h.symbol === symbol)
                ? { ...h, qty: h.qty + qty, avgPrice: (h.avgPrice * h.qty + price * qty) / (h.qty + qty) }
                : h
            );
          } else {
            newHoldings = [...state.simulatedHoldings, { symbol, qty, avgPrice: price }];
          }
        } else {
          newHoldings = state.simulatedHoldings.map(h => 
            (h.symbol === symbol) ? { ...h, qty: h.qty - qty } : h
          ).filter(h => h.qty > 0);
        }

        return { simulatedHoldings: newHoldings };
      }),

      resetPaperTrading: () => set({ 
        virtualBalance: 1000000, 
        simulatedHoldings: [], 
        virtualHistory: [] 
      }),
    }),
    {
      name: 'nextrade-paper-trading',
    }
  )
);

export default usePaperTradingStore;
