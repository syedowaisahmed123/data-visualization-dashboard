import { useState, useCallback, useRef} from "react";
import { FiSun, FiMoon } from "react-icons/fi";

import { useCrypto } from "../context/CryptoContext";
import { useTheme } from "../context/ThemeContext";
import useCoinHistory from "../hooks/useCoinHistory";

import CryptoCard from "../components/dashboard/CryptoCard";
import Filters from "../components/dashboard/Filters";
import ComparisonSelector from "../components/comparison/ComparisonSelector";
import ComparisonTable from "../components/comparison/ComparisonTable";
import PriceChart from "../components/charts/PriceChart";
import ComparisonChart from "../components/charts/ComparisonChart";

import { buildComparisonDataMulti } from "../utils/comparisonUtils";

export default function Dashboard() {
  const { coins, loading, error: coinsError, countdown} = useCrypto();
  const { theme, toggleTheme } = useTheme();
  const priceChartRef = useRef(null);
  const [filteredCoins, setFilteredCoins] = useState([]);
  const [compareIds, setCompareIds] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState("bitcoin");
  const [days, setDays] = useState(7);

//   const { data: coinsHistory,  error: historyError } = useCoinHistory([selectedCoin, ...compareIds], days);

// Price chart → single coin
const { data: coinsHistory } = useCoinHistory(
  selectedCoin ? [selectedCoin] : [],
  days
);

// Comparison → only selected comparison coins
const { data: comparisonHistory, error: historyError } =
  useCoinHistory(compareIds.length >= 2 ? compareIds : [], days);

  const anyError = coinsError || historyError;
  const isDark = theme === "dark";
  const visibleCoins = filteredCoins.length > 0 ? filteredCoins : coins;

  const handleFilter = useCallback(
    ({ search, change }) => {
      let data = [...coins];
      if (search) data = data.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
      if (change !== "all") data = data.filter(c => change === "positive" ? c.price_change_percentage_24h >= 0 : c.price_change_percentage_24h < 0);
      setFilteredCoins(data);
    },
    [coins]
  );

  const comparedCoins = coins.filter(c => compareIds.includes(c.id));
  const comparisonData = compareIds.length >= 2 ? buildComparisonDataMulti(comparisonHistory) : [];

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className={`min-h-screen p-6 space-y-6 ${isDark ? "bg-[#0F172A] text-[#F1F5F9]" : "bg-white text-[#1F2937]"}`}>
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Crypto Dashboard</h1>
        <div className="flex gap-3 items-center">
          <span className="text-sm opacity-70">Refresh in {countdown}s</span>
          <button
  onClick={toggleTheme}
  className={`p-2 rounded-full transition hover:scale-110
    ${isDark ? "bg-yellow-400 text-black" : "bg-gray-800 text-white"}
  `}
  title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
>
  {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
</button>

        </div>
      </div>

      {anyError && (
  <div className={`w-full p-3 rounded mb-4 text-sm font-medium flex items-center gap-2
    ${isDark ? "bg-red-900 text-red-400" : "bg-red-100 text-red-700"}`}
  >
    <span>⚠️</span>
    <span>{anyError}</span>
  </div>
)}
      {/* FILTER */}
      <Filters onFilter={handleFilter} />

      {/* MARKET CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {visibleCoins.map((coin) => (
          <div
      key={coin.id}
      onClick={() => {
        setSelectedCoin(coin.id);

        // smooth scroll to price chart
        setTimeout(() => {
          priceChartRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center",
            inline: "center"
          });
        }, 100);
      }}
      className="cursor-pointer"
    >
            <CryptoCard coin={coin} />
          </div>
        ))}
      </div>

      {/* PRICE CHART */}
      <div 
      ref={priceChartRef}
      className={`rounded-xl p-4 space-y-3 ${isDark ? "bg-[#1E293B]" : "bg-[#F8F9FA]"}`}>
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">{selectedCoin.toUpperCase()} Price Chart</h2>
          <div className="flex gap-2">
            {[1, 7, 30].map(d => (
              <button
                key={d}
                onClick={() => setDays(d)}
                className={`px-3 py-1 text-sm rounded ${days === d ? "bg-blue-500 text-white" : isDark ? "bg-[#0F172A]" : "bg-white"}`}
              >
                {d === 1 ? "24H" : `${d}D`}
              </button>
            ))}
          </div>
        </div>
        <PriceChart data={coinsHistory[selectedCoin]} />
      </div>

{anyError && (
  <div className={`w-full p-3 rounded mb-4 text-sm font-medium flex items-center gap-2
    ${isDark ? "bg-red-900 text-red-400" : "bg-red-100 text-red-700"}`}
  >
    <span>⚠️</span>
    <span>{anyError}</span>
  </div>
)}

      {/* COMPARISON */}
      <ComparisonSelector
  coins={coins}
  selected={compareIds}
  setSelected={setCompareIds}
/>

{compareIds.length >= 2 && (
  <>
    <ComparisonChart data={comparisonData} />
    <ComparisonTable coins={comparedCoins} />
  </>
)}

    </div>
  );
}
