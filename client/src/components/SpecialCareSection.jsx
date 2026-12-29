
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import leftImage from "../assets/objects.jpeg";
import middleImage from "../assets/middle.jpg";
import rightImage from "../assets/patient.jpg";

export default function SpecialCareSection() {
  return (
    <section className="overflow-hidden bg-[#F5F6F8] py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-6">

          {/* Left Column */}
          <div className="lg:col-span-6">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#087F6C]">
              Why Choose Us
            </p>

            <h2 className="mb-7 font-display text-4xl font-bold leading-tight text-[#102719] md:text-5xl">
              Empower Health
              <br />
              Lives With
              <br />
              <span className="text-[#087F6C]">Expert Care.</span>
            </h2>

            <div className="h-[230px] overflow-hidden rounded-[24px] md:h-[270px]">
              <img
                src={leftImage}
                alt="Healthcare equipment"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Middle Column */}
          <div className="flex flex-col lg:col-span-3 lg:pt-[100px]">
            <div className="h-[220px] overflow-hidden rounded-[24px]">
              <img
                src={middleImage}
                alt="Medical care"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <h3 className="mt-5 text-xl font-bold leading-snug text-[#102719]">
              Enhancing Lives Through Expert Care
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#5C5F60]">
              We bring patients and trusted healthcare professionals together
              to make quality healthcare accessible and convenient.
            </p>

            <Link
              to="/doctors"
              className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#C6F367] px-5 py-3 text-sm font-semibold text-[#102719] transition hover:bg-[#b5e94e]"
            >
              Find a Doctor
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-3 lg:pt-[100px]">
            <div className="h-[220px] overflow-hidden rounded-[24px] md:h-[270px]">
              <img
                src={rightImage}
                alt="Patient receiving healthcare"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
