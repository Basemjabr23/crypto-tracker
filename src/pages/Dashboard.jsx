import React, { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { useCryptoData } from "../hooks/useCryptoData";
import { api } from "../utils/api";
import CoinCard from "../components/CoinCard";
import StatCard from "../components/StatCard";
import { FaBitcoin, FaChartLine, FaDollarSign, FaSpinner } from "react-icons/fa";

const Dashboard = () => {
  const { isDark } = useContext(ThemeContext);
  const { data: coins, loading, error } = useCryptoData();
  const [globalData, setGlobalData] = useState(null);

  useEffect(() => {
    api.getGlobalData().then(setGlobalData).catch(console.error);
  }, []);

  if (loading) {
    return (
      <div
        style={{ backgroundColor: isDark ? "#0F172A" : "#f9fafb" }}
        className="min-h-screen flex items-center justify-center"
      >
        <FaSpinner className="animate-spin text-purple-600 text-6xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{ backgroundColor: isDark ? "#0F172A" : "#f9fafb" }}
        className="min-h-screen flex items-center justify-center"
      >
        <div className="text-center">
          <p className="text-red-500 text-xl mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ backgroundColor: isDark ? "#0F172A" : "#f9fafb" }}
      className="min-h-screen transition-colors duration-300"
    >
      <div className="max-w-[1800px] mx-auto px-8 py-8">
        <div className="mb-8">
          <h1
            style={{ color: isDark ? "#f1f5f9" : "#1f2937" }}
            className="text-4xl font-bold mb-2"
          >
            Cryptocurrency Dashboard
          </h1>
          <p style={{ color: isDark ? "#94a3b8" : "#6b7280" }}>
            Real-time crypto market data
          </p>
        </div>

        {globalData && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard
              title="Total Market Cap"
              value={`$${(globalData.total_market_cap.usd / 1e12).toFixed(2)}T`}
              icon={<FaDollarSign style={{ color: "#10b981" }} />}
              color="#10b981"
            />
            <StatCard
              title="24h Trading Volume"
              value={`$${(globalData.total_volume.usd / 1e9).toFixed(2)}B`}
              icon={<FaChartLine style={{ color: "#3b82f6" }} />}
              color="#3b82f6"
            />
            <StatCard
              title="Active Cryptocurrencies"
              value={globalData.active_cryptocurrencies.toLocaleString()}
              icon={<FaBitcoin style={{ color: "#f59e0b" }} />}
              color="#f59e0b"
            />
          </div>
        )}

        <div>
          <h2
            style={{ color: isDark ? "#f1f5f9" : "#1f2937" }}
            className="text-2xl font-bold mb-6"
          >
            Top Cryptocurrencies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {coins.slice(0, 20).map((coin) => (
              <CoinCard key={coin.id} coin={coin} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
