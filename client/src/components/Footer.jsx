import { Link } from "react-router-dom";
import {
  HeartPulse,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#101b18] text-white">
      <div className="container-page py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#c6f36a] text-[#10211a]">
                <HeartPulse size={23} />
              </span>
              <span className="font-display text-xl font-extrabold">
                Care<span className="text-[#c6f36a]">Sync.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
              Making quality healthcare more accessible, convenient and
              connected for everyone.
            </p>
          </div>

          <div>
            <h3 className="font-display font-bold">Quick Links</h3>
            <div className="mt-5 space-y-3 text-sm text-white/60">
              <Link className="block hover:text-[#c6f36a]" to="/">Home</Link>
              <Link className="block hover:text-[#c6f36a]" to="/doctors">Find Doctors</Link>
              <Link className="block hover:text-[#c6f36a]" to="/appointment">Book Appointment</Link>
              <Link className="block hover:text-[#c6f36a]" to="/appointments">My Appointments</Link>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold">For Professionals</h3>
            <div className="mt-5 space-y-3 text-sm text-white/60">
              <a className="block hover:text-[#c6f36a]" href="/register">Join CareSync</a>
              <a className="block hover:text-[#c6f36a]" href="/#for-doctors">Subscription Plans</a>
              <a className="block hover:text-[#c6f36a]" href="/login">Doctor Login</a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold">Get in Touch</h3>
            <div className="mt-5 space-y-4 text-sm text-white/60">
              <p className="flex items-center gap-3">
                <MapPin size={16} className="text-[#c6f36a]" />
                Kerala, India
              </p>
              <p className="flex items-center gap-3">
                <Phone size={16} className="text-[#c6f36a]" />
                +91 98765 43210
              </p>
              <p className="flex items-center gap-3">
                <Mail size={16} className="text-[#c6f36a]" />
                hello@caresync.com
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50">
          <p>© 2026 CareSync. All rights reserved.</p>
          <a href="#top" className="flex items-center gap-2 hover:text-[#c6f36a]">
            Back to top <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}