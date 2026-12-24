
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  HeartPulse,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Doctors", path: "/doctors" },
    { name:  "Blog", path: "/Blog" },
    { name: "Appointments", path: "/appointments" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C6F367] text-[#102719]">
            <HeartPulse size={25} strokeWidth={2.5} />
          </div>

          <span className="text-2xl font-bold tracking-tight text-[#102719]">
            Care<span className="text-[#087F6C]">Sync</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${
                  isActive
                    ? "text-[#087F6C]"
                    : "text-gray-600 hover:text-[#087F6C]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* RIGHT BUTTONS */}
        <div className="hidden items-center gap-4 md:flex">

          <Link
            to="/login"
            className="text-sm font-semibold text-[#102719] transition hover:text-[#087F6C]"
          >
            Login
          </Link>

          <Link
            to="/appointment"
            className="flex items-center gap-2 rounded-xl bg-[#C6F367] px-5 py-3 text-sm font-bold text-[#102719] transition hover:bg-[#b5e44e]"
          >
            Book Appointment
            <ArrowUpRight size={17} />
          </Link>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-[#102719] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </nav>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-5 md:hidden">

          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `text-sm font-semibold ${
                    isActive
                      ? "text-[#087F6C]"
                      : "text-gray-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold text-[#102719]"
            >
              Login
            </Link>

            <Link
              to="/appointment"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#C6F367] px-5 py-3 font-bold text-[#102719]"
            >
              Book Appointment
              <ArrowUpRight size={17} />
            </Link>

          </div>
        </div>
      )}

    </header>
  );
}

export default Navbar;
