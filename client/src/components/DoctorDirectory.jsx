import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  ArrowRight,
} from "lucide-react";

import { doctors } from "../data";

export default function DoctorDirectory({ compact = false }) {
  const sliderRef = useRef(null);
  const startX = useRef(0);
  const startScroll = useRef(0);
  const isDragging = useRef(false);
  const preventClick = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);

  const cardWidth = 320;
  const gap = 32;
  const scrollAmount = cardWidth + gap;

  // Update active carousel dot
  const updateActiveIndex = () => {
    if (!sliderRef.current) return;

    const index = Math.round(
      sliderRef.current.scrollLeft / scrollAmount
    );

    setActiveIndex(
      Math.min(index, doctors.length - 1)
    );
  };

  // Scroll left
  const scrollLeft = () => {
    sliderRef.current?.scrollBy({
      left: -scrollAmount,
      behavior: "smooth",
    });
  };

  // Scroll right
  const scrollRight = () => {
    sliderRef.current?.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  // Navigate using dots
  const goToSlide = (index) => {
    sliderRef.current?.scrollTo({
      left: index * scrollAmount,
      behavior: "smooth",
    });
  };

  // Mouse drag functionality
  const handlePointerDown = (e) => {
    const slider = sliderRef.current;

    if (!slider || e.pointerType === "touch") return;

    isDragging.current = false;
    startX.current = e.clientX;
    startScroll.current = slider.scrollLeft;

    slider.dataset.dragging = "true";
  };

  const handlePointerMove = (e) => {
    const slider = sliderRef.current;

    if (!slider || slider.dataset.dragging !== "true") return;

    const distance = e.clientX - startX.current;

    if (Math.abs(distance) > 5) {
      isDragging.current = true;
      slider.scrollLeft = startScroll.current - distance;
    }
  };

  const handlePointerUp = () => {
    if (isDragging.current) {
      preventClick.current = true;

      setTimeout(() => {
        preventClick.current = false;
      }, 100);
    }

    if (sliderRef.current) {
      delete sliderRef.current.dataset.dragging;
    }

    isDragging.current = false;
  };

  const handleClickCapture = (e) => {
    if (preventClick.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  useEffect(() => {
    const slider = sliderRef.current;

    if (!slider) return;

    slider.addEventListener("scroll", updateActiveIndex);

    return () => {
      slider.removeEventListener("scroll", updateActiveIndex);
    };
  }, []);

  return (
    <section
      className={`w-full overflow-hidden bg-[#F2F8F4] ${
        compact ? "py-12 md:py-16" : "py-16 md:py-24"
      }`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16">

        {/* Section Heading */}

        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">

          <div>
            {!compact && (
              <span className="mb-3 inline-block rounded-full bg-[#E4F5E9] px-4 py-2 text-sm font-semibold text-[#00846F]">
                OUR SPECIALISTS
              </span>
            )}

            <h2 className="text-3xl font-bold tracking-tight text-[#102719] md:text-4xl">
              {compact
                ? "Meet Our Doctors"
                : "Meet Our Experienced Doctors"}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 md:text-base">
              Meet our experienced healthcare professionals dedicated
              to providing you with the best care.
            </p>
          </div>

          <Link
            to="/doctors"
            className="inline-flex items-center gap-2 font-semibold text-[#00846F] transition hover:text-[#006B5F]"
          >
            View All Doctors
            <ArrowRight size={19} />
          </Link>

        </div>

        {/* Doctor Carousel */}

        <div className="relative">

          {/* Left Arrow */}

          <button
            onClick={scrollLeft}
            disabled={activeIndex === 0}
            aria-label="Previous doctors"
            className="absolute left-0 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition hover:bg-[#C6F367] disabled:opacity-50"
          >
            <ChevronLeft size={25} className="text-[#102719]" />
          </button>

          {/* Right Arrow */}

          <button
            onClick={scrollRight}
            disabled={activeIndex >= doctors.length - 1}
            aria-label="Next doctors"
            className="absolute right-0 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition hover:bg-[#C6F367] disabled:opacity-50"
          >
            <ChevronRight size={25} className="text-[#102719]" />
          </button>

          {/* Slider */}

          <div
            ref={sliderRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onClickCapture={handleClickCapture}
            className="flex gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory px-14 pb-5 pt-2 md:px-16"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              cursor: "grab",
            }}
          >

            {doctors.map((doctor) => (
              <div
                key={doctor.id}
                className="w-[280px] flex-shrink-0 snap-start overflow-hidden rounded-[26px] border border-gray-100 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:w-[320px]"
              >

                {/* Doctor Image */}

                <div className="relative h-[260px] w-full overflow-hidden bg-[#EAF2EF] sm:h-[280px]">

                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    draggable="false"
                    className="h-full w-full object-cover object-top transition duration-500 hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#00846F] shadow-sm">
                    {doctor.specialty}
                  </span>

                </div>

                {/* Doctor Details */}

                <div className="p-6">

                  {/* Experience and Rating */}

                  <div className="mb-5 flex items-center justify-between gap-2">

                    <span className="text-sm text-gray-500">
                      {doctor.experience}
                    </span>

                    <span className="flex items-center gap-1 text-sm font-bold text-[#D9A52B]">
                      <Star size={16} fill="currentColor" />
                      {doctor.rating}
                    </span>

                  </div>

                  {/* Name */}

                  <h3 className="text-xl font-bold text-[#102719]">
                    {doctor.name}
                  </h3>

                  {/* Reviews */}

                  <p className="mt-2 text-sm text-gray-500">
                    {doctor.reviews} Patient Reviews
                  </p>

                  <div className="my-5 border-t border-gray-100"></div>

                  {/* Fee and Profile */}

                  <div className="flex items-center justify-between gap-3">

                    <div>
                      <p className="text-xs text-gray-400">
                        Consultation Fee
                      </p>

                      <p className="mt-1 text-xl font-bold text-[#00846F]">
                        ₹{doctor.fee}
                      </p>
                    </div>

                    <Link
                      to={`/doctor/${doctor.id}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#00846F] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#006B5F]"
                    >
                      View Profile
                      <ArrowRight size={16} />
                    </Link>

                  </div>

                </div>

              </div>
            ))}

          </div>

          {/* Carousel Dots */}

          <div className="mt-8 flex items-center justify-center gap-3">

            {doctors.map((doctor, index) => (
              <button
                key={doctor.id}
                onClick={() => goToSlide(index)}
                aria-label={`Go to doctor ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-9 bg-[#00846F]"
                    : "w-2.5 bg-[#B9DCD0] hover:bg-[#00846F]"
                }`}
              />
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}