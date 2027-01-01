import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Stethoscope, Users, CalendarDays, Layers3, ListChecks,
  CreditCard, Wallet, ChartNoAxesCombined, Star, Bell, Settings, LogOut,
  HeartPulse, X
} from "lucide-react";

const links = [
  { label: "Dashboard", to: "/super-admin", icon: LayoutDashboard, end: true },
  { label: "Doctors", to: "/super-admin/doctors", icon: Stethoscope },
  { label: "Patients", to: "/super-admin/patients", icon: Users },
  { label: "Appointments", to: "/super-admin/appointments", icon: CalendarDays },
  { label: "Treatment Categories", to: "/super-admin/categories", icon: Layers3 },
  { label: "Specializations", to: "/super-admin/specializations", icon: ListChecks },
  { label: "Subscriptions", to: "/super-admin/subscriptions", icon: CreditCard },
  { label: "Payments", to: "/super-admin/payments", icon: Wallet },
  { label: "Reports & Analytics", to: "/super-admin/reports", icon: ChartNoAxesCombined },
  { label: "Reviews", to: "/super-admin/reviews", icon: Star },
  { label: "Notifications", to: "/super-admin/notifications", icon: Bell },
  { label: "Settings", to: "/super-admin/settings", icon: Settings },
];

export default function SuperAdminSidebar({ open, onClose }) {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("caresync_user");
    navigate("/login");
  };

  return (
    <>
      {open && <button aria-label="Close sidebar overlay" onClick={onClose} className="fixed inset-0 z-40 bg-[#102D22]/40 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#E4EBE6] bg-white transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[82px] items-center justify-between border-b border-gray-100 px-6">
          <button onClick={() => navigate("/super-admin")} className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C6F367] text-[#102D22]"><HeartPulse size={23} /></span>
            <span className="text-left"><span className="block text-xl font-extrabold tracking-tight text-[#102D22]">Care<span className="text-[#087F6C]">Sync</span></span><span className="text-[10px] font-bold uppercase tracking-[.2em] text-gray-400">Super Admin</span></span>
          </button>
          <button onClick={onClose} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"><X size={20} /></button>
        </div>
        <div className="px-4 pt-6 pb-2 text-[10px] font-bold uppercase tracking-[.18em] text-gray-400">Platform management</div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-5">
          {links.map(({ label, to, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose}
              className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-semibold transition ${isActive ? "bg-[#EAF5EF] text-[#087F6C]" : "text-[#65736B] hover:bg-[#F5F8F6] hover:text-[#102D22]"}`}>
              <Icon size={18} strokeWidth={2} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-gray-100 p-4">
          <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"><LogOut size={18} /> Logout</button>
          <p className="mt-3 px-4 text-[10px] text-gray-400">CareSync Admin · Frontend demo</p>
        </div>
      </aside>
    </>
  );
}
