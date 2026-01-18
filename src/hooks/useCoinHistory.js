import { useEffect, useState } from "react";
import axios from "axios";

export default function useCoinHistory(coinIds = ["bitcoin"], days = 7) {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!coinIds.length) return;
    setLoading(true);

    const requests = coinIds.map(id =>
      axios.get(`https://api.coingecko.com/api/v3/coins/${id}/market_chart`, {
        params: { vs_currency: "usd", days: days === "all" ? "max" : days },
      })
    );

    Promise.all(requests)
      .then(responses => {
        const result = {};
        responses.forEach((res, index) => {
          const coinId = coinIds[index];
          result[coinId] = res.data.prices.map(item => ({
            time: new Date(item[0]).toLocaleDateString(),
            price: item[1],
          }));
        });
        setData(result);
        setError(null);
      })
      .catch(err => {
        console.error("Failed to fetch coin history:", err);
        setError(" Failed to get or update prices, Due to too many req on server.");
      })
      .finally(() => setLoading(false));
  }, [coinIds.join(","), days]);

  return { data, loading, error};
}
