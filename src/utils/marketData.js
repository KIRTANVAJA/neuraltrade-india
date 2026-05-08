// Expanded Market Data for NexTrade
export const MARKETS = [
  { id: 'ALL', label: 'All Markets' },
  { id: 'NSE', label: 'NSE' },
  { id: 'BSE', label: 'BSE' },
  { id: 'MCX', label: 'MCX (Commodity)' },
  { id: 'US', label: 'Global Stocks' },
  { id: 'CRYPTO', label: 'Crypto' },
  { id: 'FOREX', label: 'Forex' },
];

export const CATEGORIES = [
  'NIFTY 50', 'SENSEX', 'BANKNIFTY', 'IT', 'Finance', 'Auto', 'FMCG', 'Pharma', 'Energy', 'Midcap', 'Smallcap', 'Trending'
];

// Helper to generate more mock data if needed
const generateStocks = () => {
  const baseData = [
    { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2945.00, change: '+1.20%', trend: 'up', market: 'NSE', category: 'NIFTY 50', sector: 'Energy' },
    { symbol: 'TCS', name: 'Tata Consultancy Services', price: 3980.50, change: '-0.45%', trend: 'down', market: 'NSE', category: 'NIFTY 50', sector: 'IT' },
    { symbol: 'INFY', name: 'Infosys Limited', price: 1620.15, change: '-1.12%', trend: 'down', market: 'NSE', category: 'IT', sector: 'IT' },
    { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd', price: 1452.30, change: '+2.10%', trend: 'up', market: 'NSE', category: 'BANKNIFTY', sector: 'Finance' },
    { symbol: 'ICICIBANK', name: 'ICICI Bank Ltd', price: 1085.45, change: '+1.80%', trend: 'up', market: 'NSE', category: 'BANKNIFTY', sector: 'Finance' },
    { symbol: 'SBIN', name: 'State Bank of India', price: 785.20, change: '+0.75%', trend: 'up', market: 'NSE', category: 'BANKNIFTY', sector: 'Finance' },
    { symbol: 'TATAMOTORS', name: 'Tata Motors Ltd', price: 945.00, change: '+3.80%', trend: 'up', market: 'NSE', category: 'Auto', sector: 'Auto' },
    { symbol: 'ZOMATO', name: 'Zomato Limited', price: 182.30, change: '+5.12%', trend: 'up', market: 'NSE', category: 'Midcap', sector: 'Tech' },
    { symbol: 'SWIGGY', name: 'Swiggy Limited', price: 420.50, change: '+1.50%', trend: 'up', market: 'NSE', category: 'Midcap', sector: 'Tech' },
    { symbol: 'ADANIENT', name: 'Adani Enterprises', price: 3120.45, change: '-0.50%', trend: 'down', market: 'NSE', category: 'NIFTY 50', sector: 'Energy' },
    { symbol: 'BHARTIARTL', name: 'Bharti Airtel', price: 1210.30, change: '+0.95%', trend: 'up', market: 'NSE', category: 'NIFTY 50', sector: 'Telecom' },
    { symbol: 'ITC', name: 'ITC Limited', price: 435.20, change: '+0.55%', trend: 'up', market: 'NSE', category: 'FMCG', sector: 'FMCG' },
    { symbol: 'ASIANPAINT', name: 'Asian Paints', price: 2850.45, change: '+0.15%', trend: 'up', market: 'NSE', category: 'FMCG', sector: 'Chemicals' },
    { symbol: 'TITAN', name: 'Titan Company', price: 3620.00, change: '-0.30%', trend: 'down', market: 'NSE', category: 'NIFTY 50', sector: 'Consumer' },
    { symbol: 'WIPRO', name: 'Wipro Limited', price: 485.30, change: '+0.25%', trend: 'up', market: 'NSE', category: 'IT', sector: 'IT' },
    { symbol: 'HCLTECH', name: 'HCL Technologies', price: 1540.20, change: '+1.10%', trend: 'up', market: 'NSE', category: 'IT', sector: 'IT' },
    { symbol: 'BAJFINANCE', name: 'Bajaj Finance', price: 7240.00, change: '-1.20%', trend: 'down', market: 'NSE', category: 'Finance', sector: 'Finance' },
    
    // US Stocks
    { symbol: 'TSLA', name: 'Tesla, Inc.', price: 14250.00, change: '+2.45%', trend: 'up', market: 'US', category: 'Tech', sector: 'Auto' },
    { symbol: 'AAPL', name: 'Apple Inc.', price: 15450.30, change: '+0.80%', trend: 'up', market: 'US', category: 'Tech', sector: 'Tech' },
    { symbol: 'NVDA', name: 'Nvidia Corp', price: 78500.20, change: '+4.12%', trend: 'up', market: 'US', category: 'Tech', sector: 'Tech' },
    { symbol: 'MSFT', name: 'Microsoft Corp', price: 34200.45, change: '+0.45%', trend: 'up', market: 'US', category: 'Tech', sector: 'Tech' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 15400.00, change: '-1.10%', trend: 'down', market: 'US', category: 'Tech', sector: 'Retail' },
    { symbol: 'META', name: 'Meta Platforms', price: 42500.30, change: '+1.20%', trend: 'up', market: 'US', category: 'Tech', sector: 'Tech' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 124500.50, change: '-0.30%', trend: 'down', market: 'US', category: 'Tech', sector: 'Tech' },

    // Crypto
    { symbol: 'BTC', name: 'Bitcoin', price: 5423450.00, change: '+2.75%', trend: 'up', market: 'CRYPTO', category: 'Crypto', sector: 'Crypto' },
    { symbol: 'ETH', name: 'Ethereum', price: 215420.00, change: '+1.45%', trend: 'up', market: 'CRYPTO', category: 'Crypto', sector: 'Crypto' },
    { symbol: 'SOL', name: 'Solana', price: 12450.30, change: '+5.80%', trend: 'up', market: 'CRYPTO', category: 'Crypto', sector: 'Crypto' },
    { symbol: 'BNB', name: 'Binance Coin', price: 48500.00, change: '-0.20%', trend: 'down', market: 'CRYPTO', category: 'Crypto', sector: 'Crypto' },

    // Commodity
    { symbol: 'GOLD', name: 'Gold MCX', price: 72450.00, change: '+0.45%', trend: 'up', market: 'MCX', category: 'Commodity', sector: 'Metal' },
    { symbol: 'SILVER', name: 'Silver MCX', price: 84500.00, change: '-0.15%', trend: 'down', market: 'MCX', category: 'Commodity', sector: 'Metal' },
    { symbol: 'CRUDEOIL', name: 'Crude Oil', price: 6540.00, change: '+1.10%', trend: 'up', market: 'MCX', category: 'Commodity', sector: 'Energy' },
  ];

  // Add more mock stocks to reach "Large database" feel
  const sectors = ['Energy', 'IT', 'Finance', 'Auto', 'FMCG', 'Tech', 'Retail', 'Telecom'];
  const markets = ['NSE', 'BSE', 'US', 'CRYPTO', 'FOREX'];
  
  for (let i = 1; i <= 50; i++) {
    const symbol = `MOCK${i}`;
    baseData.push({
      symbol,
      name: `Company ${i} Corp`,
      price: Math.floor(Math.random() * 5000) + 100,
      change: `${(Math.random() * 5).toFixed(2)}%`,
      trend: Math.random() > 0.5 ? 'up' : 'down',
      market: markets[Math.floor(Math.random() * markets.length)],
      category: 'Trending',
      sector: sectors[Math.floor(Math.random() * sectors.length)],
    });
  }

  return baseData;
};

export const MARKET_DATA = generateStocks();
