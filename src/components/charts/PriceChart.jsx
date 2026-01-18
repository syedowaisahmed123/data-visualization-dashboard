
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Brush } from "recharts";
import { useTheme } from "../../context/ThemeContext";

export default function PriceChart({ data }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  if (!data || !data.length) return null;

  return (
    <div className={`w-full h-80 sm:h-96 md:h-96 lg:h-96 p-4 rounded-xl shadow ${isDark ? "bg-[#1E293B]" : "bg-[#F8F9FA]"}`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="time" tick={{ fill: isDark ? "#CBD5E1" : "#374151" }} />
          <YAxis tick={{ fill: isDark ? "#CBD5E1" : "#374151" }} />
          <Tooltip contentStyle={{ background: isDark ? "#0F172A" : "#FFF", border: "none", borderRadius: 8 }} />
          <Line type="monotone" dataKey="price" stroke={isDark ? "#60A5FA" : "#3B82F6"} strokeWidth={2} dot={false} />
          <Brush dataKey="time" height={25} stroke={isDark ? "#60A5FA" : "#3B82F6"} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
