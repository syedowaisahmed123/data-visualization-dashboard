import { useTheme } from "../../context/ThemeContext";

export default function ComparisonTable({ coins }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className={`overflow-x-auto rounded-xl ${isDark ? "bg-[#1E293B]" : "bg-[#F8F9FA]"}`}>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left">
            <th className="p-3">Coin</th>
            <th className="p-3">Price</th>
            <th className="p-3">24h %</th>
            <th className="p-3">Market Cap</th>
          </tr>
        </thead>
        <tbody>
          {coins.map(coin => (
            <tr key={coin.id}>
              <td className="p-3">{coin.name}</td>
              <td className="p-3">${coin.current_price.toLocaleString()}</td>
              <td className={`p-3 ${coin.price_change_percentage_24h >= 0 ? "text-green-400" : "text-red-400"}`}>
                {coin.price_change_percentage_24h.toFixed(2)}%
              </td>
              <td className="p-3">${coin.market_cap.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
