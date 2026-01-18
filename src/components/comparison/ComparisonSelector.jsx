// import { useTheme } from "../../context/ThemeContext";

// export default function ComparisonSelector({ coins, selected, setSelected }) {
//   const { theme } = useTheme();
//   const isDark = theme === "dark";

//   const toggleCoin = id => {
//     setSelected(prev =>
//       prev.includes(id) ? prev.filter(c => c !== id) : prev.length < 5 ? [...prev, id] : prev
//     );
//   };

//   return (
//     <div className={`p-4 rounded-xl ${isDark ? "bg-[#1E293B]" : "bg-[#F8F9FA]"}`}>
//       <h3 className="font-semibold mb-2">Compare (Max 5)</h3>
//       <div className="flex flex-wrap gap-2">
//         {coins.map(coin => (
//           <button
//             key={coin.id}
//             onClick={() => toggleCoin(coin.id)}
//             className={`px-3 py-1 rounded-md text-sm ${
//               selected.includes(coin.id) ? "bg-blue-500 text-white" : isDark ? "bg-[#0F172A]" : "bg-white"
//             }`}
//           >
//             {coin.name}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

import { useTheme } from "../../context/ThemeContext";

export default function ComparisonSelector({ coins, selected, setSelected }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const toggleCoin = id => {
    setSelected(prev => {
      if (prev.includes(id)) {
        return prev.filter(c => c !== id);
      }
      if (prev.length >= 5) return prev;
      return [...prev, id];
    });
  };

  return (
    <div className={`p-4 rounded-xl ${isDark ? "bg-[#1E293B]" : "bg-[#F8F9FA]"}`}>
      <h3 className="font-semibold mb-2">Compare (Min 2 • Max 5)</h3>

      {selected.length === 1 && (
        <p className="text-sm text-yellow-400 mb-2">
          ⚠️ Select one more coin to compare
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        {coins.map(coin => (
          <button
            key={coin.id}
            onClick={() => toggleCoin(coin.id)}
            className={`px-3 py-1 rounded-md text-sm ${
              selected.includes(coin.id)
                ? "bg-blue-500 text-white"
                : isDark
                ? "bg-[#0F172A]"
                : "bg-white"
            }`}
          >
            {coin.name}
          </button>
        ))}
      </div>
    </div>
  );
}
