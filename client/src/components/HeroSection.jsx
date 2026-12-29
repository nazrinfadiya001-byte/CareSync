import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  CalendarCheck,
  HeartPulse,
  Star
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-[#f5f7f6] pb-16 pt-12 md:pt-16">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.95fr]">

          {/* Left Content */}
          <div>
            <span className="section-label">
              <HeartPulse size={14} />
              Your health, our priority
            </span>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.12] tracking-[-2px] text-[#14221d] sm:text-5xl lg:text-[57px]">
              Better Health
              <br />
              Starts With
              <br />
              <span className="text-[#07836f]">
                The Right Care.
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#687571]">
              Connect with trusted healthcare professionals, book
              appointments and get the care you deserve — all in one place.
            </p>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-6">

              <Link
                to="/online-consult"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#14221d] transition-colors duration-300 hover:text-[#07836f]"
              >
                Find a Doctor
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/online-consult"
                className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#BEFF6B] px-7 py-4 text-sm font-bold text-[#14221d] transition-all duration-300 hover:-translate-y-1 hover:bg-[#A9ED50] hover:shadow-lg"
              >
                Book Appointment
              </Link>

            </div>

            {/* Rating */}
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <div className="flex -space-x-3">
                {[
                  "photo-1559839734-2b71ea197ec2",
                  "photo-1612349317150-e413f6a5b16d",
                  "photo-1594824476967-48c8b964273f"
                ].map((photo) => (
                  <img
                    key={photo}
                    src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=100&q=80`}
                    alt="Healthcare professional"
                    className="h-10 w-10 rounded-full border-[3px] border-[#f5f7f6] object-cover"
                  />
                ))}
              </div>

              <div>
                <div className="flex items-center gap-1 text-sm font-bold">
                  <Star
                    size={14}
                    fill="#eab308"
                    className="text-yellow-500"
                  />
                  4.9/5
                </div>

                <p className="text-xs text-[#687571]">
                  Trusted healthcare experience
                </p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=85"
              alt="Doctor providing professional healthcare"
              className="hero-photo"
            />

            {/* Trusted Doctors Card */}
            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:left-7">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#e5f6ed] text-[#087b68]">
                <ShieldCheck size={23} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#17211f]">
                  Trusted Doctors
                </p>
                <p className="text-xs text-[#687571]">
                  Quality care you can trust
                </p>
              </div>
            </div>

            {/* Appointment Icon */}
            <div className="absolute right-4 top-4 rounded-xl bg-[#c6f36a] p-3 text-[#17211f] shadow-lg">
              <CalendarCheck size={23} />
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16 grid gap-7 border-t border-[#dce5e0] pt-8 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Verified Professionals",
              description: "Connect with qualified healthcare experts."
            },
            {
              icon: CalendarCheck,
              title: "Easy Appointments",
              description: "Book your consultation in a few simple steps."
            },
            {
              icon: HeartPulse,
              title: "Care That Matters",
              description: "Healthcare designed around your needs."
            }
          ].map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#e5f6ed] text-[#087b68]">
                <Icon size={21} />
              </div>

              <div>
                <h3 className="text-sm font-bold">
                  {title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-[#687571]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}