import { useEffect, useState } from "react";
import { ArrowUpRight, TrendingUp } from "lucide-react";

export default function StatCard({
  title,
  value,
  note,
  icon: Icon,
  trend,
  positive = true,
  color = "green",
}) {
  const [displayValue, setDisplayValue] = useState(0);

  const numericValue = Number(
    String(value).replace(/[^\d.]/g, "")
  );

  const colors = {
    green: "bg-[#EAF5EF] text-[#087F6C]",
    lime: "bg-[#F5F8E9] text-[#718B24]",
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
  };

  useEffect(() => {
    if (!Number.isFinite(numericValue)) return;

    let current = 0;
    const steps = 35;
    const increment = numericValue / steps;

    const timer = setInterval(() => {
      current += increment;

      if (current >= numericValue) {
        current = numericValue;
        clearInterval(timer);
      }

      setDisplayValue(current);
    }, 25);

    return () => clearInterval(timer);
  }, [numericValue]);

  const formattedValue =
    typeof value === "string" && value.includes("₹")
      ? `₹${Math.round(displayValue).toLocaleString("en-IN")}`
      : Number.isFinite(numericValue)
        ? Math.round(displayValue).toLocaleString("en-IN")
        : value;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[#E8EEE9] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C6F367] hover:shadow-xl">

      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#EAF5EF] opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="relative">

        <div className="flex items-center justify-between">

          <div className={`rounded-xl p-3 ${colors[color] || colors.green}`}>
            {Icon && <Icon size={22} />}
          </div>

          <span className="flex items-center gap-1 rounded-full bg-[#EAF5EF] px-2.5 py-1 text-[11px] font-bold text-[#087F6C]">
            <TrendingUp size={12} />
            {trend}
          </span>

        </div>

        <p className="mt-5 text-sm font-medium text-gray-500">
          {title}
        </p>

        <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-[#102D22]">
          {formattedValue}
        </h3>

        <div className="mt-3 flex items-center justify-between gap-2">

          <p className="text-xs text-gray-400">
            {note}
          </p>

          <ArrowUpRight
            size={17}
            className={`shrink-0 ${
              positive ? "text-[#087F6C]" : "text-red-500"
            }`}
          />

        </div>

      </div>

    </div>
  );
}