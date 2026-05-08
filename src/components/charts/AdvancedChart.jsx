import React, { useEffect, useRef, memo } from 'react';

const AdvancedChart = ({ symbol = 'RELIANCE', exchange = 'NSE', theme = 'dark' }) => {
  const container = useRef();

  useEffect(() => {
    // Determine the full symbol for TradingView (Exchange:Symbol)
    let fullSymbol = symbol;
    
    // Mapping for major markets if not already prefixed
    if (!symbol.includes(':')) {
      if (exchange === 'CRYPTO') {
        fullSymbol = `BINANCE:${symbol}USDT`;
      } else if (exchange === 'US') {
        fullSymbol = `NASDAQ:${symbol}`;
      } else if (exchange === 'NSE' || exchange === 'BSE') {
        fullSymbol = `${exchange}:${symbol}`;
      } else {
        fullSymbol = `NSE:${symbol}`;
      }
    }

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: fullSymbol,
      interval: "D",
      timezone: "Asia/Kolkata",
      theme: "dark",
      style: "1",
      locale: "en",
      enable_publishing: false,
      allow_symbol_change: true,
      calendar: false,
      support_host: "https://www.tradingview.com",
      hide_side_toolbar: false,
      details: true,
      hotlist: true,
      backgroundColor: "rgba(2, 2, 5, 1)",
      gridColor: "rgba(255, 255, 255, 0.05)",
      container_id: "tradingview_advanced_chart",
      studies: [
        "RSI@tv-basicstudies",
        "MACD@tv-basicstudies",
        "StochasticRSI@tv-basicstudies"
      ],
      show_popup_button: true,
      popup_width: "1000",
      popup_height: "650"
    });

    if (container.current) {
      container.current.innerHTML = '';
      const widgetDiv = document.createElement('div');
      widgetDiv.id = "tradingview_advanced_chart";
      widgetDiv.style.height = "100%";
      widgetDiv.style.width = "100%";
      container.current.appendChild(widgetDiv);
      container.current.appendChild(script);
    }
  }, [symbol, exchange]);

  return (
    <div className="tradingview-widget-container h-full w-full rounded-2xl overflow-hidden" ref={container}>
      <div className="tradingview-widget-container__widget h-full w-full"></div>
    </div>
  );
};

export default memo(AdvancedChart);
