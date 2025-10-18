import axios from "axios";

const BASE_URL = "https://api.coingecko.com/api/v3";

export const api = {
  getTrendingCoins: async () => {
    const response = await axios.get(`${BASE_URL}/search/trending`);
    return response.data.coins;
  },

  getMarketData: async (currency = "usd", perPage = 50) => {
    const response = await axios.get(`${BASE_URL}/coins/markets`, {
      params: {
        vs_currency: currency,
        order: "market_cap_desc",
        per_page: perPage,
        page: 1,
        sparkline: true,
        price_change_percentage: "24h,7d",
      },
    });
    return response.data;
  },

  getCoinDetails: async (coinId) => {
    try {
      const response = await axios.get(`${BASE_URL}/coins/${coinId}`, {
        params: {
          localization: false,
          tickers: false,
          market_data: true,
          community_data: false,
          developer_data: false,
          sparkline: false,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching coin details:", error);
      throw error;
    }
  },

  getCoinChart: async (coinId, days = 7) => {
    try {
      const response = await axios.get(
        `${BASE_URL}/coins/${coinId}/market_chart`,
        {
          params: {
            vs_currency: "usd",
            days: days,
            interval: days === 1 ? "hourly" : "daily",
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching chart data:", error);
      throw error;
    }
  },

  getGlobalData: async () => {
    const response = await axios.get(`${BASE_URL}/global`);
    return response.data.data;
  },
};
