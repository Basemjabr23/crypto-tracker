import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { FavoritesContext } from "../context/FavoritesContext";
import { api } from "../utils/api";
import { FaStar, FaSpinner, FaHeartBroken } from "react-icons/fa";

const Watchlist = () => {
  const { isDark } = useContext(ThemeContext);
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      if (favorites.length === 0) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const allCoins = await api.getMarketData("usd", 250);
        const favoriteCoins = allCoins.filter((coin) =>
          favorites.includes(coin.id)
        );
        setCoins(favoriteCoins);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [favorites]);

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

  if (favorites.length === 0) {
    return (
      <div
        style={{ backgroundColor: isDark ? "#0F172A" : "#f9fafb" }}
        className="min-h-screen flex items-center justify-center"
      >
        <div className="text-center">
          <FaHeartBroken
            style={{ color: isDark ? "#475569" : "#cbd5e1" }}
            className="text-8xl mx-auto mb-6"
          />
          <h2
            style={{ color: isDark ? "#f1f5f9" : "#1f2937" }}
            className="text-3xl font-bold mb-4"
          >
            Your Watchlist is Empty
          </h2>
          <p
            style={{ color: isDark ? "#94a3b8" : "#6b7280" }}
            className="mb-8"
          >
            Start adding cryptocurrencies to your watchlist by clicking the star
            icon
          </p>
          <Link
            to="/"
            className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-all inline-block font-semibold"
          >
            Browse Cryptocurrencies
          </Link>
        </div>
      </div>
    );
  }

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
            My Watchlist
          </h1>
          <p style={{ color: isDark ? "#94a3b8" : "#6b7280" }}>
            {favorites.length} {favorites.length === 1 ? "coin" : "coins"} in
            your watchlist
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr
                style={{
                  backgroundColor: isDark ? "#1E293B" : "#ffffff",
                  borderBottomColor: isDark ? "#334155" : "#e5e7eb",
                }}
                className="border-b"
              >
                <th
                  style={{ color: isDark ? "#94a3b8" : "#6b7280" }}
                  className="text-left py-4 px-4 font-semibold"
                >
                  #
                </th>
                <th
                  style={{ color: isDark ? "#94a3b8" : "#6b7280" }}
                  className="text-left py-4 px-4 font-semibold"
                >
                  Coin
                </th>
                <th
                  style={{ color: isDark ? "#94a3b8" : "#6b7280" }}
                  className="text-left py-4 px-4 font-semibold"
                >
                  Price
                </th>
                <th
                  style={{ color: isDark ? "#94a3b8" : "#6b7280" }}
                  className="text-left py-4 px-4 font-semibold"
                >
                  24h Change
                </th>
                <th
                  style={{ color: isDark ? "#94a3b8" : "#6b7280" }}
                  className="text-left py-4 px-4 font-semibold"
                >
                  Market Cap
                </th>
                <th
                  style={{ color: isDark ? "#94a3b8" : "#6b7280" }}
                  className="text-left py-4 px-4 font-semibold"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {coins.map((coin, index) => {
                const priceChange = coin.price_change_percentage_24h || 0;
                const isPositive = priceChange >= 0;

                return (
                  <tr
                    key={coin.id}
                    style={{
                      backgroundColor: isDark ? "#1E293B" : "#ffffff",
                      borderBottomColor: isDark ? "#334155" : "#e5e7eb",
                    }}
                    className="border-b hover:bg-opacity-80 transition-colors"
                  >
                    <td
                      style={{ color: isDark ? "#94a3b8" : "#6b7280" }}
                      className="py-4 px-4"
                    >
                      {index + 1}
                    </td>
                    <td className="py-4 px-4">
                      <Link
                        to={`/coin/${coin.id}`}
                        className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                      >
                        <img
                          src={coin.image}
                          alt={coin.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <div>
                          <div
                            style={{ color: isDark ? "#f1f5f9" : "#1f2937" }}
                            className="font-semibold"
                          >
                            {coin.name}
                          </div>
                          <div
                            style={{ color: isDark ? "#94a3b8" : "#6b7280" }}
                            className="text-sm uppercase"
                          >
                            {coin.symbol}
                          </div>
                        </div>
                      </Link>
                    </td>
                    <td
                      style={{ color: isDark ? "#f1f5f9" : "#1f2937" }}
                      className="py-4 px-4 font-semibold"
                    >
                      ${coin.current_price.toLocaleString()}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`font-semibold ${
                          isPositive ? "text-green-500" : "text-red-500"
                        }`}
                      >
                        {isPositive ? "▲" : "▼"}{" "}
                        {Math.abs(priceChange).toFixed(2)}%
                      </span>
                    </td>
                    <td
                      style={{ color: isDark ? "#f1f5f9" : "#1f2937" }}
                      className="py-4 px-4"
                    >
                      ${(coin.market_cap / 1e9).toFixed(2)}B
                    </td>
                    <td className="py-4 px-4">
                      <button
                        onClick={() => toggleFavorite(coin.id)}
                        className="text-yellow-500 hover:scale-110 transition-transform text-xl"
                      >
                        <FaStar />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Watchlist;
