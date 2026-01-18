// // import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
// // import { useTheme } from "../../context/ThemeContext";

// // const COLORS = ["#3B82F6", "#10B981", "#EF4444", "#F59E0B", "#8B5CF6"];

// // export default function ComparisonChart({ data }) {
// //   const { theme } = useTheme();
// //   const isDark = theme === "dark";

// //   if (!data || data.length === 0) return null;

// //   const keys = Object.keys(data[0]).filter(k => k !== "time");

// //   return (
// //     <div className={`h-96 p-4 rounded-xl shadow ${isDark ? "bg-[#1E293B]" : "bg-[#F8F9FA]"}`}>
// //       <ResponsiveContainer>
// //         <LineChart data={data}>
// //           <XAxis dataKey="time" tick={{ fill: isDark ? "#CBD5E1" : "#374151" }} />
// //           <YAxis unit="%" tick={{ fill: isDark ? "#CBD5E1" : "#374151" }} />
// //           <Tooltip
// //             formatter={value => `${value.toFixed(2)}%`}
// //             contentStyle={{ background: isDark ? "#0F172A" : "#FFF", border: "none", borderRadius: 8 }}
// //           />
// //           {keys.map((key, idx) => (
// //             <Line key={key} dataKey={key} stroke={COLORS[idx % COLORS.length]} dot={false} strokeWidth={2} />
// //           ))}
// //         </LineChart>
// //       </ResponsiveContainer>
// //     </div>
// //   );
// // }

// import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
// import { useTheme } from "../../context/ThemeContext";

// const COLORS = ["#3B82F6", "#10B981", "#EF4444", "#F59E0B", "#8B5CF6"];

// export default function ComparisonChart({ data }) {
//   const { theme } = useTheme();
//   const isDark = theme === "dark";

//   if (!data || data.length === 0) return null;

//   const keys = Object.keys(data[0]).filter(k => k !== "time");

//   return (
//     <div className={`w-full h-80 sm:h-96 md:h-96 lg:h-96 p-4 rounded-xl shadow ${isDark ? "bg-[#1E293B]" : "bg-[#F8F9FA]"}`}>
//       <ResponsiveContainer width="100%" height="100%">
//         <LineChart data={data}>
//           <XAxis dataKey="time" tick={{ fill: isDark ? "#CBD5E1" : "#374151" }} />
//           <YAxis unit="%" tick={{ fill: isDark ? "#CBD5E1" : "#374151" }} />
//           <Tooltip
//             formatter={value => `${value.toFixed(2)}%`}
//             contentStyle={{ background: isDark ? "#0F172A" : "#FFF", border: "none", borderRadius: 8 }}
//           />
//           {keys.map((key, idx) => (
//             <Line key={key} dataKey={key} stroke={COLORS[idx % COLORS.length]} dot={false} strokeWidth={2} />
//           ))}
//         </LineChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useTheme } from "../../context/ThemeContext";

const COLORS = ["#3B82F6", "#10B981", "#EF4444"];

export default function ComparisonChart({ data }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  if (!data?.length) return null;

  const keys = Object.keys(data[0]).filter(k => k !== "time");

  return (
    <div
      className={`rounded-xl p-4 shadow ${isDark ? "bg-[#1E293B]" : "bg-[#F8F9FA]"}`}
      style={{ height: 360 }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="time" />
          <YAxis unit="%" />
          <Tooltip formatter={v => `${v.toFixed(2)}%`} />
          {keys.map((k, i) => (
            <Line key={k} dataKey={k} stroke={COLORS[i]} dot={false} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
