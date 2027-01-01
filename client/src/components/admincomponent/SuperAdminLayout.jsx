import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import SuperAdminSidebar from "./SuperAdminSidebar";
import SuperAdminTopbar from "./SuperAdminTopbar";

const titles = {
  "/super-admin": "Dashboard",
  "/super-admin/doctors": "Manage Doctors",
  "/super-admin/patients": "Manage Patients",
  "/super-admin/appointments": "Manage Appointments",
  "/super-admin/categories": "Treatment Categories",
  "/super-admin/specializations": "Specializations",
  "/super-admin/subscriptions": "Subscriptions",
  "/super-admin/payments": "Payments",
  "/super-admin/reports": "Reports & Analytics",
  "/super-admin/reviews": "Reviews",
  "/super-admin/notifications": "Notifications",
  "/super-admin/settings": "Settings",
};

export default function SuperAdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();
  const title = titles[pathname] || "Super Admin";
  return (
    <div className="min-h-screen bg-[#F5F6F8]">
      <SuperAdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="min-h-screen lg:pl-[270px]">
        <SuperAdminTopbar title={title} onMenuClick={() => setSidebarOpen(true)} />
        <main className="mx-auto w-full max-w-[1600px] p-4 md:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
