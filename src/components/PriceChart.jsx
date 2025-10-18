import React, { useContext } from "react";
import { Line } from "react-chartjs-2";
import { ThemeContext } from "../context/ThemeContext";
import "../utils/chartConfig";

const PriceChart = ({ chartData, coinName }) => {
  const { isDark } = useContext(ThemeContext);

  if (!chartData || chartData.prices.length === 0) {
    return (
      <div className="text-center py-20">
        <p style={{ color: isDark ? "#94a3b8" : "#6b7280" }}>
          No chart data available
        </p>
      </div>
    );
  }

  const prices = chartData.prices.map((price) => price[1]);
  const timestamps = chartData.prices.map((price) => {
    const date = new Date(price[0]);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  });

  const data = {
    labels: timestamps,
    datasets: [
      {
        label: `${coinName} Price`,
        data: prices,
        borderColor: "#8b5cf6",
        backgroundColor: isDark
          ? "rgba(139, 92, 246, 0.1)"
          : "rgba(139, 92, 246, 0.05)",
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: "#8b5cf6",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: isDark ? "#1e293b" : "#ffffff",
        titleColor: isDark ? "#f1f5f9" : "#1f2937",
        bodyColor: isDark ? "#cbd5e1" : "#6b7280",
        borderColor: isDark ? "#334155" : "#e5e7eb",
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: function (context) {
            return `$${context.parsed.y.toLocaleString()}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: isDark ? "#94a3b8" : "#6b7280",
          maxTicksLimit: 8,
        },
      },
      y: {
        grid: {
          color: isDark ? "#334155" : "#e5e7eb",
        },
        ticks: {
          color: isDark ? "#94a3b8" : "#6b7280",
          callback: function (value) {
            return "$" + value.toLocaleString();
          },
        },
      },
    },
    interaction: {
      mode: "index",
      intersect: false,
    },
  };

  return (
    <div className="h-[400px]">
      <Line data={data} options={options} />
    </div>
  );
};

export default PriceChart;
