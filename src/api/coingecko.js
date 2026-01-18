import axios from "axios";

const api = axios.create({
  baseURL: "https://api.coingecko.com/api/v3",
  timeout: 10000,
});



export const getMarketData = () =>
  api.get("/coins/markets", {
    params: {
      vs_currency: "usd",
      order: "market_cap_desc",
      per_page: 5,
      page: 1,
      price_change_percentage: "24h",
    },
  });

export const getCoinHistory = (id, days) =>
  api.get(`/coins/${id}/market_chart`, {
    params: { vs_currency: "usd", days },
  });