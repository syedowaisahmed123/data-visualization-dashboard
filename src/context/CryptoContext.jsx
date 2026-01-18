// import { createContext, useContext, useEffect, useState } from "react";
// import { getMarketData } from "../api/coingecko";

// const CryptoContext = createContext();

// export const CryptoProvider = ({children}) => {

//     const [coins, setCoins] = useState([]);
//     const [loading, setLoading] = useState(true);

//     const fetchCoins = async () => {
//         setLoading(true);
//         const res = await getMarketData();
//         setCoins(res.data)
//         setLoading(false);
//     }

//     useEffect(() => {
//         fetchCoins();
//         // const interval = setInterval(fetchCoins, 30000);
//         // return () => clearInterval(interval)
//     }, []);

//     return(
//         <CryptoContext.Provider value= {{coins, loading}}>
//             {children}
//         </CryptoContext.Provider>
//     );
// };

// export const useCrypto = () => useContext(CryptoContext)


import { createContext, useContext, useEffect, useRef, useState } from "react";
import axios from "axios";

const CryptoContext = createContext();

export const CryptoProvider = ({ children }) => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(30);

  const timerRef = useRef(null);

  const fetchCoins = async () => {
    try {
      console.log("fteching triggered")
      const res = await axios.get(
        "https://api.coingecko.com/api/v3/coins/markets",
        {
          params: {
            vs_currency: "usd",
            order: "market_cap_desc",
            per_page: 5,
            price_change_percentage: "24h",
          },
        }
      );

      setCoins(res.data);
      setError(null);
    } catch (err) {
      setError(" Failed to get or update prices, Due to too many req on server.");
    } finally {
      setLoading(false);
      setCountdown(30); // RESET TIMER AFTER FETCH
    }
  };

  useEffect(() => {
    fetchCoins(); // initial fetch (NO DELAY)

    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev === 1) {
          fetchCoins();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <CryptoContext.Provider
      value={{
        coins,
        loading,
        error,
        countdown,
      }}
    >
      {children}
    </CryptoContext.Provider>
  );
};

export const useCrypto = () => useContext(CryptoContext);

