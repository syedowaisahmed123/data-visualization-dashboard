import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function CryptoCard({ coin }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const positive = coin.price_change_percentage_24h >= 0;

  return (
    <div
      className={`rounded-xl p-4 transition shadow-sm
        ${isDark ? "bg-[#1E293B]" : "bg-[#F8F9FA]"}
      `}
    >
      <div className="flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <img src={coin.image} className="w-6 h-6" />
          <span className="font-semibold">{coin.name}</span>
        </div>

        <span
          className={`flex items-center gap-1 text-sm font-medium
            ${positive ? "text-[#10B981]" : "text-[#EF4444]"}
          `}
        >
          {positive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          {coin.price_change_percentage_24h.toFixed(2)}%
        </span>
      </div>

      <p className="text-2xl font-bold mt-2">
        ${coin.current_price.toLocaleString()}
      </p>

      <p className="text-xs mt-1 opacity-70">
        Market Cap: ${coin.market_cap.toLocaleString()}
      </p>

      <p className="text-xs opacity-70">
        24h Volume: ${coin.total_volume.toLocaleString()}
      </p>
    </div>
  );
}
