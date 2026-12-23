import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import doctorImage from "../assets/pexels-shkrabaanthony-5214968(1).jpg";

export default function AboutSection() {
  const features = [
    "Easy access to healthcare professionals",
    "Convenient appointment booking",
    "Patient-focused healthcare experience",
  ];

  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-6 lg:grid-cols-2 lg:gap-12">

        {/* LEFT SIDE - IMAGE */}
        <div className="relative w-full">
          <img
            src={doctorImage}
            alt="Professional female doctor"
            className="mx-auto block h-auto w-full max-w-[600px] rounded-2xl object-contain"
          />

          {/* EXPERIENCE BADGE */}
          <div className="absolute bottom-5 left-5 rounded-xl bg-[#C6F367] px-5 py-4 shadow-lg">
            <p className="font-display text-2xl font-extrabold text-[#102719]">
              10+
            </p>
            <p className="text-xs font-semibold text-[#365B32]">
              Years of care
            </p>
          </div>
        </div>

        {/* RIGHT SIDE - CONTENT */}
        <div className="px-2 lg:pl-0 lg:pr-16">
          <span className="inline-flex rounded-full bg-[#EAF5EF] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#087F6C]">
            About CareSync
          </span>

          <h2 className="mt-6 max-w-[550px] text-3xl font-bold leading-[1.15] tracking-tight text-[#111714] sm:text-4xl lg:text-[42px]">
            Making healthcare simpler, smarter and more accessible.
          </h2>

          <p className="mt-6 max-w-[570px] text-sm leading-7 text-[#687571]">
            CareSync brings patients and healthcare professionals together
            through a simple and convenient appointment experience. We help
            you discover doctors, explore specialties and manage your care.
          </p>

          {/* FEATURES */}
          <div className="mt-7 space-y-5">
            {features.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2
                  size={19}
                  className="shrink-0 text-[#07836F]"
                />
                <span className="text-sm font-semibold text-[#263A32]">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* BUTTON */}
          <Link
            to="/doctors"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#087F6C] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#065F52] hover:shadow-lg"
          >
            Explore Our Doctors
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}