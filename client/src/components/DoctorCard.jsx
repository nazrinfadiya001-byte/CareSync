import { useRef } from "react";
import { doctors } from "../data";
import DoctorCard from "./DoctorCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function DoctorDirectory({ compact = false }) {
  const sliderRef = useRef(null);

  const displayedDoctors = compact
    ? doctors.slice(0, 4)
    : doctors;

  const scrollCards = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction * 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-[#F5F8F5] px-4 py-16 md:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#087F6C]">
              Our Specialists
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#102719] md:text-4xl">
              Meet Our Doctors
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Find the right specialist for your healthcare needs.
            </p>
          </div>

          {/* Laptop Navigation */}
          <div className="hidden gap-3 md:flex">
            <button
              onClick={() => scrollCards(-1)}
              className="rounded-full border bg-white p-3 transition hover:bg-[#C6F367]"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={() => scrollCards(1)}
              className="rounded-full border bg-white p-3 transition hover:bg-[#C6F367]"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Horizontal Cards */}
        <div
          ref={sliderRef}
          className="flex gap-4 overflow-x-auto pb-5 snap-x snap-mandatory md:hidden"
          style={{
            scrollbarWidth: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {displayedDoctors.map((doctor) => (
            <div
              key={doctor.id}
              className="w-[85%] min-w-[85%] snap-start"
            >
              <DoctorCard doctor={doctor} />
            </div>
          ))}
        </div>

        {/* Laptop Grid - Existing Layout */}
        <div className="hidden grid-cols-2 gap-6 md:grid lg:grid-cols-3 xl:grid-cols-4">
          {displayedDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>

        {/* Mobile Hint */}
        <p className="mt-2 text-center text-xs text-gray-400 md:hidden">
          Swipe left to explore more doctors →
        </p>

      </div>
    </section>
  );
}
