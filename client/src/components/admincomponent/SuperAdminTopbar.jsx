import { useEffect, useRef, useState } from "react";
import {
  Bell,
  Menu,
  Search,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { readAdminList } from "../superadmin/adminData";

export default function SuperAdminTopbar({ onMenuClick, title }) {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const unread = readAdminList("notifications").filter(
    (notification) => !notification.read
  ).length;

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () =>
      document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const goTo = (path) => {
    setDropdownOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-30 flex min-h-[82px] items-center justify-between gap-4 border-b border-[#E8EEE9] bg-white/95 px-4 backdrop-blur md:px-8">
      {/* Left section */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-xl border border-gray-200 p-2 text-[#102D22] hover:bg-[#EAF5EF] lg:hidden"
        >
          <Menu size={20} />
        </button>

        <div>
          <p className="text-xs text-gray-400">
            CareSync / Administration
          </p>
          <h1 className="truncate text-lg font-bold text-[#102D22] md:text-xl">
            {title}
          </h1>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2 md:gap-4">
        <label className="hidden h-10 w-56 items-center gap-2 rounded-xl bg-[#F5F8F6] px-3 text-gray-400 md:flex">
          <Search size={16} />
          <input
            placeholder="Search dashboard..."
            className="w-full bg-transparent text-xs text-[#102D22] outline-none"
          />
        </label>

        {/* Notifications */}
        <button
          onClick={() => navigate("/super-admin/notifications")}
          className="relative rounded-xl p-2.5 text-[#52645A] transition hover:bg-[#EAF5EF]"
          title="Notifications"
        >
          <Bell size={19} />

          {unread > 0 && (
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#087F6C]" />
          )}
        </button>

        {/* Profile dropdown */}
        <div className="relative border-l border-gray-100 pl-3 md:pl-4" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-[#F5F8F6]"
            aria-expanded={dropdownOpen}
            aria-label="Open admin profile menu"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C6F367] text-sm font-bold text-[#102D22]">
              SA
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-xs font-bold text-[#102D22]">
                Super Admin
              </p>
              <p className="text-[10px] text-gray-400">
                Administrator
              </p>
            </div>

            <ChevronDown
              size={15}
              className={`hidden text-gray-400 transition-transform sm:block ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-2xl border border-[#E5ECE7] bg-white p-2 shadow-xl">
              <div className="border-b border-gray-100 px-3 py-3">
                <p className="text-sm font-bold text-[#102D22]">
                  Super Admin
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Administrator
                </p>
              </div>

              <button
                onClick={() => goTo("/super-admin/profile")}
                className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#102D22] transition hover:bg-[#EAF5EF] hover:text-[#087F6C]"
              >
                <UserRound size={17} />
                My Profile
              </button>

              <button
                onClick={() => goTo("/super-admin/settings")}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#102D22] transition hover:bg-[#EAF5EF] hover:text-[#087F6C]"
              >
                <Settings size={17} />
                Settings
              </button>

              <div className="my-1 border-t border-gray-100" />

              <button
                onClick={() => {
                  setDropdownOpen(false);
                  navigate("/login");
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50"
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}