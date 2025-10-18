import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaStar, FaRegStar } from "react-icons/fa";
import { FavoritesContext } from "../context/FavoritesContext";
import { ThemeContext } from "../context/ThemeContext";

const CoinCard = ({ coin }) => {
  const { toggleFavorite, isFavorite } = useContext(FavoritesContext);
  const { isDark } = useContext(ThemeContext);

  const priceChange = coin.price_change_percentage_24h || 0;
  const isPositive = priceChange >= 0;

  return (
    <div
      style={{
        backgroundColor: isDark ? "#1E293B" : "#ffffff",
        borderColor: isDark ? "#334155" : "#e5e7eb",
      }}
      className="rounded-xl border p-5 hover:shadow-xl transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <img
            src={coin.image}
            alt={coin.name}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h3
              style={{ color: isDark ? "#f1f5f9" : "#1f2937" }}
              className="font-bold text-lg leading-tight"
            >
              {coin.name}
            </h3>
            <span
              style={{ color: isDark ? "#94a3b8" : "#6b7280" }}
              className="text-sm uppercase"
            >
              {coin.symbol}
            </span>
          </div>
        </div>

        <button
          onClick={() => toggleFavorite(coin.id)}
          className="text-2xl hover:scale-110 transition-transform"
        >
          {isFavorite(coin.id) ? (
            <FaStar className="text-yellow-500" />
          ) : (
            <FaRegStar style={{ color: isDark ? "#94a3b8" : "#9ca3af" }} />
          )}
        </button>
      </div>

      <div className="mb-4">
        <div
          style={{ color: isDark ? "#f1f5f9" : "#1f2937" }}
          className="text-2xl font-bold mb-1"
        >
          ${coin.current_price.toLocaleString()}
        </div>
        <div
          className={`text-sm font-semibold ${
            isPositive ? "text-green-500" : "text-red-500"
          }`}
        >
          {isPositive ? "▲" : "▼"} {Math.abs(priceChange).toFixed(2)}%
        </div>
      </div>

      <div
        style={{
          color: isDark ? "#94a3b8" : "#6b7280",
          borderColor: isDark ? "#334155" : "#e5e7eb",
        }}
        className="text-sm space-y-2 pt-4 border-t"
      >
        <div className="flex justify-between">
          <span>Market Cap:</span>
          <span className="font-semibold">
            ${(coin.market_cap / 1e9).toFixed(2)}B
          </span>
        </div>
        <div className="flex justify-between">
          <span>Volume 24h:</span>
          <span className="font-semibold">
            ${(coin.total_volume / 1e9).toFixed(2)}B
          </span>
        </div>
      </div>

      <Link
        to={`/coin/${coin.id}`}
        className="block mt-5 text-center bg-gradient-to-r from-purple-600 to-violet-600 text-white py-2.5 rounded-lg hover:from-purple-700 hover:to-violet-700 transition-all font-medium"
      >
        View Details
      </Link>
    </div>
  );
};

export default CoinCard;
