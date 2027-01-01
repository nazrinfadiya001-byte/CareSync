import { useEffect, useMemo, useState } from "react";
import {
  Users,
  UserRound,
  Stethoscope,
  CalendarDays,
  IndianRupee,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  XCircle,
  Activity,
  RefreshCw,
  MoreHorizontal,
} from "lucide-react";

import { readAdminList } from "../../components/superadmin/adminData";

const COLORS = {
  green: "#087F6C",
  lime: "#C6F367",
  dark: "#102D22",
  soft: "#EAF5EF",
};

const monthlyData = [
  { month: "Jan", appointments: 35 },
  { month: "Feb", appointments: 48 },
  { month: "Mar", appointments: 42 },
  { month: "Apr", appointments: 65 },
  { month: "May", appointments: 55 },
  { month: "Jun", appointments: 78 },
  { month: "Jul", appointments: 68 },
  { month: "Aug", appointments: 90 },
  { month: "Sep", appointments: 75 },
  { month: "Oct", appointments: 105 },
  { month: "Nov", appointments: 95 },
  { month: "Dec", appointments: 120 },
];

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "NA";

const formatCurrency = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

const getDate = (value) => {
  if (!value) return null;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const formatDate = (value) => {
  const date = getDate(value);

  if (!date) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getStatus = (item) =>
  String(item?.status || item?.appointmentStatus || "Pending").toLowerCase();

const getAppointmentAmount = (appointment) =>
  Number(
    appointment?.consultationFee ??
      appointment?.fee ??
      appointment?.amount ??
      0
  );

function StatusBadge({ status }) {
  const value = String(status || "Pending").toLowerCase();

  let style = "bg-amber-50 text-amber-700";

  if (
    ["approved", "completed", "confirmed", "active", "paid"].includes(value)
  ) {
    style = "bg-emerald-50 text-emerald-700";
  } else if (
    ["cancelled", "canceled", "rejected", "inactive"].includes(value)
  ) {
    style = "bg-red-50 text-red-600";
  } else if (["pending"].includes(value)) {
    style = "bg-amber-50 text-amber-700";
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ${style}`}
    >
      {value}
    </span>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  positive = true,
  color = "green",
}) {
  const iconStyles = {
    green: "bg-[#EAF5EF] text-[#087F6C]",
    lime: "bg-[#F2FBDD] text-[#607E16]",
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            iconStyles[color]
          }`}
        >
          <Icon size={23} />
        </div>

        {trend && (
          <span
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
              positive
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-600"
            }`}
          >
            {positive ? (
              <TrendingUp size={13} />
            ) : (
              <TrendingDown size={13} />
            )}
            {trend}
          </span>
        )}
      </div>

      <p className="mt-5 text-sm font-medium text-gray-500">{title}</p>

      <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#102D22]">
        {value}
      </h3>

      <p className="mt-2 text-xs text-gray-400">{description}</p>
    </div>
  );
}

function Panel({ title, subtitle, children, action }) {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#102D22]">{title}</h2>
          {subtitle && (
            <p className="mt-1 text-xs text-gray-400">{subtitle}</p>
          )}
        </div>

        {action}
      </div>

      {children}
    </section>
  );
}

function EmptyState({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF5EF] text-[#087F6C]">
        <Activity size={22} />
      </div>
      <p className="text-sm text-gray-400">{message}</p>
    </div>
  );
}

function PersonRow({ person, type }) {
  const name =
    person?.name ||
    person?.fullName ||
    person?.doctorName ||
    person?.patientName ||
    "Unknown";

  const image =
    person?.profileImage ||
    person?.image ||
    person?.photo ||
    person?.avatar;

  const secondary =
    type === "doctor"
      ? person?.specialty || person?.category || "Doctor"
      : person?.email || person?.phone || "Patient";

  return (
    <div className="flex items-center justify-between gap-3 border-b border-gray-50 py-3 last:border-0">
      <div className="flex min-w-0 items-center gap-3">
        {image ? (
          <img
            src={image}
            alt={name}
            className="h-10 w-10 shrink-0 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5EF] text-sm font-bold text-[#087F6C]">
            {getInitials(name)}
          </div>
        )}

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#102D22]">
            {name}
          </p>
          <p className="truncate text-xs text-gray-400">{secondary}</p>
        </div>
      </div>

      <StatusBadge status={person?.status || "Active"} />
    </div>
  );
}

export default function SuperAdminDashboard() {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDashboard = () => {
    try {
      setDoctors(readAdminList("doctors") || []);
      setPatients(readAdminList("patients") || []);
      setAppointments(readAdminList("appointments") || []);
      setSubscriptions(readAdminList("subscriptions") || []);
    } catch (error) {
      console.error("Dashboard loading error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();

    const handleUpdate = () => loadDashboard();

    window.addEventListener("caresync-admin-update", handleUpdate);
    window.addEventListener("storage", handleUpdate);

    return () => {
      window.removeEventListener("caresync-admin-update", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  const stats = useMemo(() => {
    const approvedDoctors = doctors.filter((doctor) =>
      ["approved", "active"].includes(getStatus(doctor))
    );

    const completedAppointments = appointments.filter((appointment) =>
      ["completed"].includes(getStatus(appointment))
    );

    const revenue = appointments
      .filter(
        (appointment) =>
          getStatus(appointment) === "completed" ||
          String(appointment?.paymentStatus || "").toLowerCase() === "paid"
      )
      .reduce(
        (total, appointment) => total + getAppointmentAmount(appointment),
        0
      );

    return {
      doctors: doctors.length,
      approvedDoctors: approvedDoctors.length,
      patients: patients.length,
      appointments: appointments.length,
      completed: completedAppointments.length,
      revenue,
    };
  }, [doctors, patients, appointments]);

  const recentAppointments = useMemo(() => {
    return [...appointments]
      .sort((a, b) => {
        const dateA = getDate(
          a?.createdAt || a?.appointmentDate || a?.date
        );
        const dateB = getDate(
          b?.createdAt || b?.appointmentDate || b?.date
        );

        return (dateB?.getTime() || 0) - (dateA?.getTime() || 0);
      })
      .slice(0, 5);
  }, [appointments]);

  const recentDoctors = doctors.slice(-5).reverse();
  const recentPatients = patients.slice(-5).reverse();

  const appointmentStatus = useMemo(() => {
    const completed = appointments.filter(
      (item) => getStatus(item) === "completed"
    ).length;

    const pending = appointments.filter(
      (item) => getStatus(item) === "pending"
    ).length;

    const cancelled = appointments.filter((item) =>
      ["cancelled", "canceled", "rejected"].includes(getStatus(item))
    ).length;

    const other = Math.max(
      0,
      appointments.length - completed - pending - cancelled
    );

    return { completed, pending, cancelled, other };
  }, [appointments]);

  const totalStatus =
    appointmentStatus.completed +
    appointmentStatus.pending +
    appointmentStatus.cancelled +
    appointmentStatus.other;

  const percentage = (value) =>
    totalStatus ? (value / totalStatus) * 100 : 0;

  const statusItems = [
    {
      label: "Completed",
      value: appointmentStatus.completed,
      color: "#087F6C",
    },
    {
      label: "Pending",
      value: appointmentStatus.pending,
      color: "#C6F367",
    },
    {
      label: "Cancelled",
      value: appointmentStatus.cancelled,
      color: "#F87171",
    },
    {
      label: "Other",
      value: appointmentStatus.other,
      color: "#CBD5E1",
    },
  ];

  const maxAppointments = Math.max(
    ...monthlyData.map((item) => item.appointments),
    1
  );

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#EAF5EF] border-t-[#087F6C]" />
          <p className="mt-3 text-sm text-gray-500">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F8F6] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1500px]">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#EAF5EF] px-3 py-1 text-xs font-semibold text-[#087F6C]">
              <span className="h-2 w-2 rounded-full bg-[#087F6C]" />
              Super Admin Dashboard
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#102D22] sm:text-3xl">
              Welcome back, Admin!
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Here's what's happening with CareSync today.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-sm">
              <p className="text-xs text-gray-400">Today</p>
              <p className="mt-1 text-sm font-semibold text-[#102D22]">
                {today}
              </p>
            </div>

            <button
              onClick={loadDashboard}
              className="flex h-12 items-center gap-2 rounded-xl bg-[#102D22] px-4 text-sm font-semibold text-white transition hover:bg-[#087F6C]"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Doctors"
            value={stats.doctors.toLocaleString("en-IN")}
            description={`${stats.approvedDoctors} approved or active doctors`}
            icon={Stethoscope}
            color="green"
          />

          <StatCard
            title="Total Patients"
            value={stats.patients.toLocaleString("en-IN")}
            description="Registered patients"
            icon={Users}
            color="lime"
          />

          <StatCard
            title="Total Appointments"
            value={stats.appointments.toLocaleString("en-IN")}
            description={`${stats.completed} completed appointments`}
            icon={CalendarDays}
            color="blue"
          />

          <StatCard
            title="Total Revenue"
            value={formatCurrency(stats.revenue)}
            description="From completed or paid appointments"
            icon={IndianRupee}
            color="orange"
          />
        </div>

        {/* Charts */}
        <div className="mb-7 grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* Monthly chart */}
          <div className="xl:col-span-2">
            <Panel
              title="Appointment Overview"
              subtitle="Illustrative monthly appointment trend"
              action={
                <span className="rounded-lg bg-[#EAF5EF] px-3 py-1.5 text-xs font-semibold text-[#087F6C]">
                  Yearly
                </span>
              }
            >
              <div className="mb-5 flex flex-wrap items-center gap-5">
                <div>
                  <p className="text-xs text-gray-400">Total appointments</p>
                  <p className="mt-1 text-2xl font-bold text-[#102D22]">
                    {stats.appointments}
                  </p>
                </div>

                <div className="h-9 w-px bg-gray-100" />

                <div>
                  <p className="text-xs text-gray-400">
                    Completed appointments
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#087F6C]">
                    {stats.completed}
                  </p>
                </div>
              </div>

              <div className="flex h-56 items-end gap-2 overflow-x-auto border-b border-gray-100 pb-2 sm:gap-4">
                {monthlyData.map((item) => {
                  const height =
                    (item.appointments / maxAppointments) * 100;

                  return (
                    <div
                      key={item.month}
                      className="flex min-w-[25px] flex-1 flex-col items-center justify-end gap-2"
                    >
                      <span className="text-[10px] font-medium text-gray-400">
                        {item.appointments}
                      </span>

                      <div className="flex h-40 w-full items-end justify-center">
                        <div
                          className="w-full max-w-8 rounded-t-lg bg-[#087F6C] transition-all duration-300 hover:bg-[#C6F367]"
                          style={{ height: `${height}%` }}
                          title={`${item.appointments} appointments`}
                        />
                      </div>

                      <span className="text-[10px] text-gray-400 sm:text-xs">
                        {item.month}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#087F6C]" />
                Monthly appointments (sample chart data)
              </div>
            </Panel>
          </div>

          {/* Appointment status */}
          <Panel
            title="Appointment Status"
            subtitle="Current appointment distribution"
          >
            <div className="flex flex-col items-center">
              <div
                className="relative flex h-48 w-48 items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(
                    #087F6C 0% ${percentage(
                      appointmentStatus.completed
                    )}%,
                    #C6F367 ${percentage(
                      appointmentStatus.completed
                    )}% ${percentage(
                      appointmentStatus.completed +
                        appointmentStatus.pending
                    )}%,
                    #F87171 ${percentage(
                      appointmentStatus.completed +
                        appointmentStatus.pending
                    )}% ${percentage(
                      appointmentStatus.completed +
                        appointmentStatus.pending +
                        appointmentStatus.cancelled
                    )}%,
                    #CBD5E1 ${percentage(
                      appointmentStatus.completed +
                        appointmentStatus.pending +
                        appointmentStatus.cancelled
                    )}% 100%
                  )`,
                }}
              >
                <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-3xl font-bold text-[#102D22]">
                    {stats.appointments}
                  </span>
                  <span className="text-xs text-gray-400">Appointments</span>
                </div>
              </div>

              <div className="mt-6 w-full space-y-3">
                {statusItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-gray-500">
                        {item.label}
                      </span>
                    </div>

                    <span className="text-sm font-bold text-[#102D22]">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Panel>
        </div>

        {/* Recent appointments */}
        <div className="mb-7">
          <Panel
            title="Recent Appointments"
            subtitle="Latest appointment activity"
            action={
              <span className="rounded-lg bg-[#EAF5EF] px-3 py-1.5 text-xs font-semibold text-[#087F6C]">
                Latest 5
              </span>
            }
          >
            {recentAppointments.length === 0 ? (
              <EmptyState message="No appointments available yet." />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left">
                  <thead>
                    <tr className="border-b border-gray-100 text-xs uppercase tracking-wider text-gray-400">
                      <th className="px-3 py-3 font-semibold">Patient</th>
                      <th className="px-3 py-3 font-semibold">Doctor</th>
                      <th className="px-3 py-3 font-semibold">Date</th>
                      <th className="px-3 py-3 font-semibold">Amount</th>
                      <th className="px-3 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentAppointments.map((appointment, index) => {
                      const patient =
                        appointment?.patientName ||
                        appointment?.name ||
                        appointment?.patient?.name ||
                        "Patient";

                      const doctor =
                        appointment?.doctorName ||
                        appointment?.doctor?.name ||
                        "Doctor";

                      return (
                        <tr
                          key={appointment?.id || index}
                          className="border-b border-gray-50 transition hover:bg-[#F8FBF9]"
                        >
                          <td className="px-3 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF5EF] text-xs font-bold text-[#087F6C]">
                                {getInitials(patient)}
                              </div>
                              <span className="text-sm font-semibold text-[#102D22]">
                                {patient}
                              </span>
                            </div>
                          </td>

                          <td className="px-3 py-4 text-sm text-gray-500">
                            {doctor}
                          </td>

                          <td className="px-3 py-4 text-sm text-gray-500">
                            {formatDate(
                              appointment?.appointmentDate ||
                                appointment?.date ||
                                appointment?.createdAt
                            )}
                          </td>

                          <td className="px-3 py-4 text-sm font-semibold text-[#102D22]">
                            {formatCurrency(
                              getAppointmentAmount(appointment)
                            )}
                          </td>

                          <td className="px-3 py-4">
                            <StatusBadge status={appointment?.status} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Panel>
        </div>

        {/* Doctors and patients */}
        <div className="mb-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Panel
            title="Recently Added Doctors"
            subtitle="Latest doctor registrations"
            action={
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF5EF] text-[#087F6C]">
                <Stethoscope size={17} />
              </div>
            }
          >
            {recentDoctors.length === 0 ? (
              <EmptyState message="No doctors registered yet." />
            ) : (
              <div>
                {recentDoctors.map((doctor, index) => (
                  <PersonRow
                    key={doctor?.id || index}
                    person={doctor}
                    type="doctor"
                  />
                ))}
              </div>
            )}
          </Panel>

          <Panel
            title="Recently Registered Patients"
            subtitle="Latest patient registrations"
            action={
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F2FBDD] text-[#607E16]">
                <UserRound size={17} />
              </div>
            }
          >
            {recentPatients.length === 0 ? (
              <EmptyState message="No patients registered yet." />
            ) : (
              <div>
                {recentPatients.map((patient, index) => (
                  <PersonRow
                    key={patient?.id || index}
                    person={patient}
                    type="patient"
                  />
                ))}
              </div>
            )}
          </Panel>
        </div>

        {/* Bottom summary */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div className="flex items-center justify-between rounded-2xl bg-[#102D22] p-5 text-white">
            <div>
              <p className="text-sm text-white/60">Active Subscriptions</p>
              <h3 className="mt-2 text-3xl font-bold">
                {
                  subscriptions.filter(
                    (item) => getStatus(item) === "active"
                  ).length
                }
              </h3>
              <p className="mt-2 text-xs text-white/50">
                Active subscription plans
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C6F367] text-[#102D22]">
              <CheckCircle2 size={24} />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5">
            <div>
              <p className="text-sm text-gray-400">Pending Appointments</p>
              <h3 className="mt-2 text-3xl font-bold text-[#102D22]">
                {appointmentStatus.pending}
              </h3>
              <p className="mt-2 text-xs text-gray-400">
                Waiting for confirmation
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Clock size={24} />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5">
            <div>
              <p className="text-sm text-gray-400">Cancelled Appointments</p>
              <h3 className="mt-2 text-3xl font-bold text-[#102D22]">
                {appointmentStatus.cancelled}
              </h3>
              <p className="mt-2 text-xs text-gray-400">
                Cancelled or rejected bookings
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <XCircle size={24} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-gray-200 pt-5 text-xs text-gray-400 sm:flex-row">
          <p>© {new Date().getFullYear()} CareSync. All rights reserved.</p>
          <p className="font-medium text-[#087F6C]">
            Healthcare management made simpler.
          </p>
        </div>
      </div>
    </div>
  );
}