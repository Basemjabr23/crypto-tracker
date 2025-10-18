import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const StatCard = ({ title, value, icon, color }) => {
  const { isDark } = useContext(ThemeContext);

  return (
    <div
      style={{
        backgroundColor: isDark ? "#1E293B" : "#ffffff",
        borderColor: isDark ? "#334155" : "#e5e7eb",
      }}
      className="rounded-xl border p-6 hover:shadow-xl transition-all"
    >
      <div className="flex items-center justify-between">
        <div>
          <p
            style={{ color: isDark ? "#94a3b8" : "#6b7280" }}
            className="text-sm mb-2"
          >
            {title}
          </p>
          <p
            style={{ color: isDark ? "#f1f5f9" : "#1f2937" }}
            className="text-2xl font-bold"
          >
            {value}
          </p>
        </div>
        <div
          style={{ backgroundColor: `${color}20` }}
          className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
