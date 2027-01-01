import { Link } from "react-router-dom";
import {
  UserRound,
  Stethoscope,
  ArrowRight,
} from "lucide-react";

import { StatusBadge } from "./AdminTable";
import { readAdminList } from "../superadmin/adminData";

export default function RecentDoctors() {
  const rows = readAdminList("doctors").slice(0, 5);

  return (
    <section className="rounded-2xl border border-[#E8EEE9] bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#F5F8E9] p-3 text-[#718B24]">
            <Stethoscope size={20} />
          </div>

          <div>
            <h3 className="font-bold text-[#102D22]">
              Recently registered doctors
            </h3>
            <p className="mt-1 text-xs text-gray-400">
              Latest doctor registrations
            </p>
          </div>
        </div>

        <Link
          to="/super-admin/doctors"
          className="flex items-center gap-1 text-xs font-bold text-[#087F6C] hover:underline"
        >
          View all
          <ArrowRight size={14} />
        </Link>
      </div>

      {rows.length > 0 ? (
        <div className="space-y-4">
          {rows.map((doctor, index) => (
            <div
              key={doctor.id || index}
              className="group flex items-center gap-3 rounded-xl p-2 transition duration-300 hover:bg-[#F5F9F6]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF5EF] text-[#087F6C] transition group-hover:bg-[#C6F367]">
                <UserRound size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-[#102D22]">
                  {doctor.name || "Unnamed Doctor"}
                </p>
                <p className="mt-1 truncate text-xs text-gray-400">
                  {doctor.specialty || doctor.specialization || "General"}
                  {doctor.category ? ` · ${doctor.category}` : ""}
                </p>
              </div>

              <div className="shrink-0">
                <StatusBadge status={doctor.status || "Active"} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl bg-[#F8FAF8] py-12 text-center">
          <UserRound size={35} className="text-gray-300" />
          <p className="mt-3 text-sm font-semibold text-[#102D22]">
            No doctors registered
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Registered doctors will appear here.
          </p>
        </div>
      )}
    </section>
  );
}