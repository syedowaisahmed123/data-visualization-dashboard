import { useEffect, useState } from "react";
import useDebounce from "../../hooks/useDebounce";
import { useTheme } from "../../context/ThemeContext";

export default function Filters({ onFilter }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [search, setSearch] = useState("");
  const [change, setChange] = useState("all");

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    onFilter({ search: debouncedSearch, change });
  }, [debouncedSearch, change, onFilter]);

  const clearFilters = () => {
    setSearch("");
    setChange("all");
  };

  return (
    <div
      className={`flex flex-wrap md:gap-4 gap-2 p-4 rounded-xl
        ${isDark ? "bg-[#1E293B]" : "bg-[#F8F9FA]"}
      `}
    >
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search crypto..."
        className={`px-4 py-2 rounded-md outline-none w-50 md:w-96
          ${isDark ? "bg-[#0F172A] text-white" : "bg-white"}
        `}
      />

      <select
        value={change}
        onChange={(e) => setChange(e.target.value)}
        className={`px-4 py-2 rounded-md outline-none
          ${isDark ? "bg-[#0F172A] text-white" : "bg-white"}
        `}
      >
        <option value="all">All</option>
        <option value="positive">Positive</option>
        <option value="negative">Negative</option>
      </select>

      <button
        onClick={clearFilters}
        className="px-4 py-2 rounded-md bg-red-500 text-white"
      >
        Clear
      </button>
    </div>
  );
}
