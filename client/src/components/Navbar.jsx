
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HeartPulse, Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Online Consult", path: "/online-consult" },
    { name: "Doctors", path: "/doctors" },
    
     { name: "Appointments", path: "/appointments" },
    { name: "Blog", path: "/blog" },
   
    { name: "Contact", path: "/contact" },
    
    { name: "Doctor Profile", path: "/doctor-profile" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E8EEE9] bg-white">
      <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center gap-6 px-5 lg:px-8">

        {/* LOGO */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2"
          onClick={() => setMenuOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C6F367]">
            <HeartPulse
              size={25}
              strokeWidth={2.5}
              className="text-[#102D22]"
            />
          </div>

          <span className="text-[22px] font-extrabold tracking-tight text-[#102D22]">
            Care<span className="text-[#087F6C]">Sync</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-4 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `whitespace-nowrap text-[12px] font-semibold transition ${
                  isActive
                    ? "text-[#087F6C]"
                    : "text-[#424B46] hover:text-[#087F6C]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* RIGHT BUTTONS */}
        <div className="hidden shrink-0 items-center gap-4 xl:flex">
          <Link
            to="/login"
            className="whitespace-nowrap text-[13px] font-bold text-[#102D22] hover:text-[#087F6C]"
          >
            Login
          </Link>

          <Link
            to="/appointment"
            className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#C6F367] px-5 py-3 text-[13px] font-bold text-[#102D22] transition hover:bg-[#B3E94E]"
          >
            Book Appointment
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="ml-auto flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF5EF] text-[#102D22] xl:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="border-t border-[#E8EEE9] bg-white px-5 py-5 shadow-lg xl:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-sm font-semibold ${
                    isActive
                      ? "bg-[#EAF5EF] text-[#087F6C]"
                      : "text-[#424B46] hover:bg-[#F5F8F5]"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E8EEE9] pt-4">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl border border-[#DDE8E1] py-3 text-center text-sm font-bold text-[#102D22]"
            >
              Login
            </Link>

            <Link
              to="/appointment"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-1 rounded-xl bg-[#C6F367] py-3 text-sm font-bold text-[#102D22]"
            >
              Book Appointment
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
