import { useMemo, useState } from "react";
import {
  CalendarDays,
  TrendingUp,
  IndianRupee,
  CalendarCheck,
} from "lucide-react";

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function getDate(value) {
  if (!value) return null;

  const date = new Date(value);

  if (!Number.isNaN(date.getTime())) return date;

  return null;
}

export default function DashboardChart({
  appointments = [],
  payments = [],
  period,
  setPeriod,
}) {
  const [activeBar, setActiveBar] = useState(null);

  const chartData = useMemo(() => {
    const now = new Date();

    let labels = [];
    let appointmentValues = [];
    let revenueValues = [];

    if (period === "Last 7 days" || period === "Last 30 days") {
      const days = period === "Last 7 days" ? 7 : 30;

      labels = Array.from({ length: days }, (_, index) => {
        const date = new Date();
        date.setDate(now.getDate() - (days - 1 - index));

        return date.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
        });
      });

      appointmentValues = Array(days).fill(0);
      revenueValues = Array(days).fill(0);

      appointments.forEach((item) => {
        const date = getDate(item.date);
        if (!date) return;

        const difference = Math.floor(
          (new Date(now.getFullYear(), now.getMonth(), now.getDate()) -
            new Date(date.getFullYear(), date.getMonth(), date.getDate())) /
            86400000
        );

        if (difference >= 0 && difference < days) {
          appointmentValues[days - 1 - difference]++;
        }
      });

      payments.forEach((item) => {
        if (item.status !== "Successful") return;

        const date = getDate(item.date || item.createdAt);
        if (!date) return;

        const difference = Math.floor(
          (new Date(now.getFullYear(), now.getMonth(), now.getDate()) -
            new Date(date.getFullYear(), date.getMonth(), date.getDate())) /
            86400000
        );

        if (difference >= 0 && difference < days) {
          revenueValues[days - 1 - difference] += Number(
            String(item.amount || 0).replace(/[^\d.]/g, "")
          );
        }
      });
    } else {
      labels = months;

      appointmentValues = Array(12).fill(0);
      revenueValues = Array(12).fill(0);

      appointments.forEach((item) => {
        const date = getDate(item.date);
        if (!date || date.getFullYear() !== now.getFullYear()) return;

        appointmentValues[date.getMonth()]++;
      });

      payments.forEach((item) => {
        if (item.status !== "Successful") return;

        const date = getDate(item.date || item.createdAt);
        if (!date || date.getFullYear() !== now.getFullYear()) return;

        revenueValues[date.getMonth()] += Number(
          String(item.amount || 0).replace(/[^\d.]/g, "")
        );
      });
    }

    return labels.map((label, index) => ({
      label,
      appointments: appointmentValues[index],
      revenue: revenueValues[index],
    }));
  }, [appointments, payments, period]);

  const maxAppointments = Math.max(
    ...chartData.map((item) => item.appointments),
    1
  );

  const maxRevenue = Math.max(
    ...chartData.map((item) => item.revenue),
    1
  );

  const totalAppointments = chartData.reduce(
    (total, item) => total + item.appointments,
    0
  );

  const totalRevenue = chartData.reduce(
    (total, item) => total + item.revenue,
    0
  );

  return (
    <section className="rounded-2xl border border-[#E8EEE9] bg-white p-5 shadow-sm transition duration-300 hover:shadow-md md:p-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-[#EAF5EF] p-2 text-[#087F6C]">
              <TrendingUp size={19} />
            </div>

            <h3 className="text-lg font-bold text-[#102D22]">
              Performance analytics
            </h3>
          </div>

          <p className="mt-2 text-xs text-gray-400">
            Appointment activity and payment performance
          </p>
        </div>

        <select
          value={period}
          onChange={(event) => setPeriod(event.target.value)}
          className="rounded-xl border border-[#E8EEE9] bg-[#F8FAF8] px-3 py-2.5 text-xs font-semibold text-[#102D22] outline-none focus:border-[#087F6C]"
        >
          <option>This year</option>
          <option>Last 30 days</option>
          <option>Last 7 days</option>
        </select>

      </div>

      {/* Summary */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">

        <div className="rounded-xl bg-[#EAF5EF] p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#087F6C]">
            <CalendarCheck size={16} />
            Appointments
          </div>

          <p className="mt-2 text-2xl font-extrabold text-[#102D22]">
            {totalAppointments}
          </p>

          <p className="mt-1 text-[11px] text-gray-500">
            In selected period
          </p>
        </div>

        <div className="rounded-xl bg-[#F5F8E9] p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#687C21]">
            <IndianRupee size={16} />
            Revenue
          </div>

          <p className="mt-2 text-2xl font-extrabold text-[#102D22]">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </p>

          <p className="mt-1 text-[11px] text-gray-500">
            Successful payments
          </p>
        </div>

      </div>

      {/* Chart */}
      <div className="mt-7">

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

          <p className="text-sm font-bold text-[#102D22]">
            Activity breakdown
          </p>

          <div className="flex items-center gap-4 text-[10px] text-gray-500">

            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#087F6C]" />
              Appointments
            </span>

            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#C6F367]" />
              Revenue
            </span>

          </div>

        </div>

        <div className="relative flex h-56 items-end gap-1 border-b border-l border-gray-100 px-2 pb-0 pt-3 sm:gap-2">

          {[25, 50, 75, 100].map((line) => (
            <div
              key={line}
              className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-gray-100"
              style={{ bottom: `${line}%` }}
            />
          ))}

          {chartData.map((item, index) => {
            const appointmentHeight =
              (item.appointments / maxAppointments) * 100;

            const revenueHeight =
              (item.revenue / maxRevenue) * 100;

            const isActive = activeBar === index;

            return (
              <div
                key={`${item.label}-${index}`}
                className="relative z-10 flex h-full min-w-0 flex-1 flex-col items-center justify-end"
                onMouseEnter={() => setActiveBar(index)}
                onMouseLeave={() => setActiveBar(null)}
              >

                {/* Tooltip */}
                {isActive && (
                  <div className="absolute bottom-full z-20 mb-2 w-36 rounded-xl bg-[#102D22] p-3 text-white shadow-xl">

                    <p className="mb-2 text-xs font-bold">
                      {item.label}
                    </p>

                    <p className="text-[10px] text-[#C6F367]">
                      Appointments: {item.appointments}
                    </p>

                    <p className="mt-1 text-[10px] text-white/80">
                      Revenue: ₹{item.revenue.toLocaleString("en-IN")}
                    </p>

                  </div>
                )}

                {/* Bars */}
                <div className="flex h-[calc(100%-24px)] w-full items-end justify-center gap-0.5 sm:gap-1">

                  <div
                    style={{
                      height: `${Math.max(appointmentHeight, 2)}%`,
                      animationDelay: `${index * 35}ms`,
                    }}
                    className="chart-bar w-[42%] max-w-5 rounded-t-md bg-[#087F6C] transition-all duration-300 hover:bg-[#102D22]"
                  />

                  <div
                    style={{
                      height: `${Math.max(revenueHeight, 2)}%`,
                      animationDelay: `${index * 35 + 50}ms`,
                    }}
                    className="chart-bar w-[42%] max-w-5 rounded-t-md bg-[#C6F367] transition-all duration-300 hover:bg-[#A9D84B]"
                  />

                </div>

                <span className="mt-2 h-6 text-center text-[9px] text-gray-400 sm:text-[10px]">
                  {item.label}
                </span>

              </div>
            );
          })}

        </div>

      </div>

      <div className="mt-5 flex items-center gap-2 text-xs text-gray-400">
        <CalendarDays size={14} />
        Data is calculated from available CareSync records.
      </div>

    </section>
  );
}