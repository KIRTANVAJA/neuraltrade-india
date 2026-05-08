# NexTrade India 🚀

NexTrade is a premium, institutional-grade trading terminal built for the modern investor. It seamlessly bridges the gap between simulated practice and real wealth management, featuring a stunning neon-dark glassmorphic UI.

## 🌟 Key Features

*   **Dual Execution Engine**: Instantly switch between the **Paper Trading Sandbox** (with a ₹10,00,000 virtual balance) and your **Real Portfolio**.
*   **Live Market Data**: Fully integrated real-time global price feeds across NSE, BSE, NASDAQ, Crypto, and Forex.
*   **Advanced Charting**: Native integration with the official **TradingView Advanced Chart Widget** and Market Tickers.
*   **AI Candlestick Analysis**: Automated detection of critical candlestick patterns (Hammer, Engulfing, Doji) and a real-time Technical Indicators scorecard.
*   **Institutional Broker Sync**: Built-in OAuth architecture to connect with top brokers like Zerodha Kite and Groww.
*   **Native Mobile Application**: Cross-platform support powered by Capacitor with native haptic feedback and splash screens.

## 🛠️ Technology Stack

*   **Frontend**: React.js, Vite, Tailwind CSS
*   **State Management**: Zustand (with localStorage persistence)
*   **Animations**: Framer Motion
*   **Icons**: Lucide React
*   **Mobile App Engine**: Capacitor (iOS & Android)
*   **Charting**: TradingView Widget API

## 📱 Mobile App Features
NexTrade is built to operate as a true native app:
- Fullscreen immersive mode with a dark status bar.
- Native heavy haptic vibration feedback for order executions.
- Custom mobile splash screens.
- PWA (Progressive Web App) browser installation support.

## 🚀 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/nextrade-india.git
   cd nextrade-india
   ```

2. **Install Web Dependencies:**
   ```bash
   npm install
   ```

3. **Start Development Server:**
   ```bash
   npm run dev
   ```
   *The platform will start at http://localhost:5173*

4. **Build Mobile Application (Android):**
   ```bash
   npm run build
   npx cap sync
   # Open the `android/` folder in Android Studio to build the APK.
   ```

## 🔒 Security
- All sensitive API keys and broker tokens are managed via environment variables.
- Ensure your `.env` file is never pushed to version control.
