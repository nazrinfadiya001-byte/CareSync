import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Clock,
  UserRound,
  Stethoscope,
  Search,
  XCircle,
  CheckCircle2,
  CalendarCheck,
  ClipboardList,
  ArrowUpRight,
  Filter,
} from "lucide-react";

import { readBookings, saveBookings } from "../utils";

export default function Appointments() {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    setBookings(readBookings());
  }, []);

  const cancelAppointment = (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    const updatedBookings = bookings.map((booking) =>
      booking.id === id
        ? { ...booking, status: "Cancelled" }
        : booking
    );

    setBookings(updatedBookings);
    saveBookings(updatedBookings);
  };

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        (booking.doctorName || "").toLowerCase().includes(search) ||
        (booking.patientName || "").toLowerCase().includes(search) ||
        (booking.specialty || "").toLowerCase().includes(search);

      const matchesFilter =
        activeFilter === "All" ||
        (activeFilter === "Requested" &&
          (booking.status || "Requested") === "Requested") ||
        (activeFilter === "Cancelled" &&
          booking.status === "Cancelled");

      return matchesSearch && matchesFilter;
    });
  }, [bookings, searchTerm, activeFilter]);

  const totalAppointments = bookings.length;

  const requestedAppointments = bookings.filter(
    (booking) => (booking.status || "Requested") === "Requested"
  ).length;

  const cancelledAppointments = bookings.filter(
    (booking) => booking.status === "Cancelled"
  ).length;

  const stats = [
    {
      title: "Total Appointments",
      value: totalAppointments,
      icon: ClipboardList,
      color: "bg-[#EAF5EF] text-[#087F6C]",
    },
    {
      title: "Requested",
      value: requestedAppointments,
      icon: CalendarCheck,
      color: "bg-[#F0F5D9] text-[#718D24]",
    },
    {
      title: "Cancelled",
      value: cancelledAppointments,
      icon: XCircle,
      color: "bg-[#FCECEC] text-[#D65B5B]",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F5F7F5] px-4 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#087F6C]">
              <span className="h-2 w-2 rounded-full bg-[#C6F367]"></span>
              CARESYNC / APPOINTMENTS
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#102719] md:text-4xl">
              My Appointments
            </h1>

            <p className="mt-2 text-sm text-gray-500 md:text-base">
              Manage and keep track of all your healthcare appointments.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white px-5 py-4 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#087F6C]">
              <CalendarDays size={22} />
            </div>

            <div>
              <p className="text-xs text-gray-500">Your appointments</p>
              <p className="text-xl font-bold text-[#102719]">
                {totalAppointments.toString().padStart(2, "0")}
              </p>
            </div>
          </div>
        </div>

        {/* STAT CARDS */}
        <div className="mb-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {stat.title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-[#102719]">
                      {stat.value.toString().padStart(2, "0")}
                    </h2>
                  </div>

                  <div className={`rounded-2xl p-4 ${stat.color}`}>
                    <Icon size={25} />
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs text-gray-400">
                  <ArrowUpRight size={15} />
                  Your appointment overview
                </div>
              </div>
            );
          })}
        </div>

        {/* APPOINTMENTS SECTION */}
        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

          {/* SECTION HEADER */}
          <div className="border-b border-gray-100 p-6 md:p-8">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-xl font-bold text-[#102719]">
                  Appointment History
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  View and manage your booked appointments.
                </p>
              </div>

              {/* SEARCH */}
              <div className="relative w-full lg:max-w-sm">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Search doctor or patient..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFBFA] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#087F6C] focus:ring-2 focus:ring-[#087F6C]/10"
                />
              </div>
            </div>

            {/* FILTER BUTTONS */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="mr-2 flex items-center gap-2 text-sm text-gray-500">
                <Filter size={16} />
                Filter:
              </div>

              {["All", "Requested", "Cancelled"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                    activeFilter === filter
                      ? "bg-[#087F6C] text-white shadow-md shadow-[#087F6C]/20"
                      : "bg-[#F3F5F3] text-gray-600 hover:bg-[#EAF5EF]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* APPOINTMENT LIST */}
          <div className="p-6 md:p-8">
            {filteredBookings.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF5EF] text-[#087F6C]">
                  <CalendarDays size={35} />
                </div>

                <h3 className="text-xl font-bold text-[#102719]">
                  No Appointments Found
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                  {bookings.length === 0
                    ? "You haven't booked any appointments yet. Your appointments will appear here."
                    : "No appointments match your search or selected filter."}
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {filteredBookings.map((booking) => {
                  const isCancelled = booking.status === "Cancelled";

                  return (
                    <div
                      key={booking.id}
                      className="group rounded-2xl border border-gray-100 bg-[#FCFDFC] p-5 transition duration-300 hover:border-[#B9DCCB] hover:shadow-md md:p-6"
                    >
                      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                        {/* DOCTOR DETAILS */}
                        <div className="flex items-center gap-4">
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#EAF5EF] text-[#087F6C]">
                            <Stethoscope size={28} />
                          </div>

                          <div>
                            <h3 className="text-lg font-bold text-[#102719]">
                              {booking.doctorName || "Doctor"}
                            </h3>

                            <p className="mt-1 text-sm text-[#087F6C]">
                              {booking.specialty || "General Medicine"}
                            </p>

                            <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                              <span>Appointment ID:</span>
                              <span className="font-semibold text-gray-600">
                                {booking.id}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* STATUS */}
                        <div>
                          <span
                            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${
                              isCancelled
                                ? "bg-red-50 text-red-600"
                                : "bg-[#EAF5EF] text-[#087F6C]"
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${
                                isCancelled
                                  ? "bg-red-500"
                                  : "bg-[#087F6C]"
                              }`}
                            ></span>

                            {booking.status || "Requested"}
                          </span>
                        </div>
                      </div>

                      {/* DETAILS */}
                      <div className="mt-6 grid gap-4 border-t border-gray-100 pt-5 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="flex items-center gap-3">
                          <div className="rounded-xl bg-[#F0F5D9] p-3 text-[#718D24]">
                            <UserRound size={19} />
                          </div>

                          <div>
                            <p className="text-xs text-gray-400">
                              Patient Name
                            </p>
                            <p className="mt-1 text-sm font-semibold text-[#102719]">
                              {booking.patientName || "Not provided"}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#087F6C]">
                            <CalendarDays size={19} />
                          </div>

                          <div>
                            <p className="text-xs text-gray-400">
                              Appointment Date
                            </p>
                            <p className="mt-1 text-sm font-semibold text-[#102719]">
                              {booking.date || "Not available"}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="rounded-xl bg-[#F0F1F5] p-3 text-[#737987]">
                            <Clock size={19} />
                          </div>

                          <div>
                            <p className="text-xs text-gray-400">
                              Appointment Time
                            </p>
                            <p className="mt-1 text-sm font-semibold text-[#102719]">
                              {booking.time || "Not available"}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* ACTIONS */}
                      <div className="mt-5 flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs text-gray-400">
                          {isCancelled
                            ? "This appointment has been cancelled."
                            : "Please arrive a few minutes before your appointment."}
                        </p>

                        {!isCancelled && (
                          <button
                            onClick={() => cancelAppointment(booking.id)}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-100 px-5 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-50"
                          >
                            <XCircle size={17} />
                            Cancel Appointment
                          </button>
                        )}

                        {isCancelled && (
                          <span className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400">
                            <CheckCircle2 size={17} />
                            Cancelled
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM NOTE */}
        <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#DCEBD8] bg-[#EDF6E9] p-5">
          <div className="rounded-xl bg-white p-2 text-[#087F6C]">
            <CheckCircle2 size={20} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#102719]">
              Your Health Matters
            </h3>

            <p className="mt-1 text-xs leading-5 text-gray-600">
              Keep track of your appointments and stay connected with your
              healthcare providers through CareSync.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}