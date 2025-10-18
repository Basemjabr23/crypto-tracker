import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { FaNewspaper } from "react-icons/fa";

const News = () => {
  const { isDark } = useContext(ThemeContext);

  const newsItems = [
    {
      id: 1,
      title: "Bitcoin Reaches New All-Time High",
      description:
        "Bitcoin surpasses $110,000 mark as institutional adoption continues to grow.",
      source: "CryptoNews",
      time: "2 hours ago",
    },
    {
      id: 2,
      title: "Ethereum 2.0 Upgrade Successfully Implemented",
      description:
        "The long-awaited Ethereum upgrade brings significant improvements to scalability.",
      source: "CoinDesk",
      time: "5 hours ago",
    },
    {
      id: 3,
      title: "Major Banks Announce Crypto Trading Services",
      description:
        "Leading financial institutions are now offering cryptocurrency trading to customers.",
      source: "Bloomberg Crypto",
      time: "1 day ago",
    },
    {
      id: 4,
      title: "NFT Market Shows Signs of Recovery",
      description:
        "Trading volumes increase as new projects attract investor interest.",
      source: "NFT News",
      time: "1 day ago",
    },
    {
      id: 5,
      title: "Regulatory Framework for Crypto Assets Announced",
      description:
        "Government releases comprehensive guidelines for cryptocurrency regulation.",
      source: "Reuters",
      time: "2 days ago",
    },
    {
      id: 6,
      title: "DeFi Protocol Launches Revolutionary Feature",
      description:
        "New decentralized finance platform introduces innovative lending mechanism.",
      source: "DeFi Pulse",
      time: "2 days ago",
    },
  ];

  return (
    <div
      style={{ backgroundColor: isDark ? "#0F172A" : "#f9fafb" }}
      className="min-h-screen transition-colors duration-300"
    >
      <div className="w-full px-6 py-8">
        <div className="mb-8">
          <h1
            style={{ color: isDark ? "#f1f5f9" : "#1f2937" }}
            className="text-4xl font-bold mb-2"
          >
            Crypto News
          </h1>
          <p style={{ color: isDark ? "#94a3b8" : "#6b7280" }}>
            Latest updates from the cryptocurrency world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems.map((news) => (
            <div
              key={news.id}
              style={{
                backgroundColor: isDark ? "#1E293B" : "#ffffff",
                borderColor: isDark ? "#334155" : "#e5e7eb",
              }}
              className="rounded-xl border p-6 hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-purple-600 p-3 rounded-lg">
                  <FaNewspaper className="text-white text-xl" />
                </div>
                <div className="flex-1">
                  <p
                    style={{ color: isDark ? "#94a3b8" : "#6b7280" }}
                    className="text-sm mb-1"
                  >
                    {news.source} • {news.time}
                  </p>
                </div>
              </div>

              <h3
                style={{ color: isDark ? "#f1f5f9" : "#1f2937" }}
                className="text-xl font-bold mb-3"
              >
                {news.title}
              </h3>

              <p
                style={{ color: isDark ? "#94a3b8" : "#6b7280" }}
                className="text-sm leading-relaxed"
              >
                {news.description}
              </p>

              <button className="mt-4 text-purple-600 hover:text-purple-700 font-semibold text-sm">
                Read More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News;
