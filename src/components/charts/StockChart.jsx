import React from 'react';
import Chart from 'react-apexcharts';

const StockChart = ({ color = '#00FF9D', height = 150 }) => {
  const options = {
    chart: {
      type: 'area',
      sparkline: { enabled: true },
      animations: { enabled: true, easing: 'easeinout', speed: 800 },
      background: 'transparent',
    },
    colors: [color],
    stroke: { curve: 'smooth', width: 2 },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.45,
        opacityTo: 0.05,
        stops: [0, 100]
      }
    },
    tooltip: { enabled: false }
  };

  const series = [{
    name: 'price',
    data: Array.from({ length: 20 }, () => Math.floor(Math.random() * 100) + 50)
  }];

  return (
    <Chart
      options={options}
      series={series}
      type="area"
      height={height}
    />
  );
};

export default StockChart;
