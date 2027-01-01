import { Link } from "react-router-dom";
import { CalendarDays, ArrowRight } from "lucide-react";
import AdminTable, { StatusBadge } from "./AdminTable";
import { readAdminList } from "../superadmin/adminData";

export default function RecentAppointments() {
  const rows = readAdminList("appointments").slice(0, 5);

  return (
    <section className="overflow-hidden rounded-2xl border border-[#E8EEE9] bg-white p-5 shadow-sm transition hover:shadow-md">

      <div className="mb-5 flex items-center justify-between gap-3">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#087F6C]">
            <CalendarDays size={20} />
          </div>

          <div>
            <h3 className="font-bold text-[#102D22]">
              Recent appointments
            </h3>

            <p className="mt-1 text-xs text-gray-400">
              Latest patient bookings
            </p>
          </div>

        </div>

        <Link
          to="/super-admin/appointments"
          className="flex items-center gap-1 text-xs font-bold text-[#087F6C] hover:underline"
        >
          View all
          <ArrowRight size={14} />
        </Link>

      </div>

      {rows.length > 0 ? (
        <div className="overflow-x-auto">

          <AdminTable
            columns={[
              {
                key: "patientName",
                label: "Patient",
              },
              {
                key: "doctorName",
                label: "Doctor",
              },
              {
                key: "date",
                label: "Date",
              },
              {
                key: "status",
                label: "Status",
                render: (value) => <StatusBadge status={value} />,
              },
            ]}
            rows={rows}
          />

        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl bg-[#F8FAF8] py-12 text-center">

          <CalendarDays size={35} className="text-gray-300" />

          <p className="mt-3 text-sm font-semibold text-[#102D22]">
            No appointments yet
          </p>

          <p className="mt-1 text-xs text-gray-400">
            New bookings will appear here.
          </p>

        </div>
      )}

    </section>
  );
}