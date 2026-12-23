import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  ArrowRight,
} from "lucide-react";

import { doctors } from "../data";

export default function DoctorDirectory() {
  const carouselRef = useRef(null);
  const dragRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // Find active card
  const updateActiveCard = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const cards = [...carousel.children];

    const center =
      carousel.getBoundingClientRect().left +
      carousel.clientWidth / 2;

    let closestIndex = 0;
    let minDistance = Infinity;

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;

      const distance = Math.abs(center - cardCenter);

      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  // Move to selected card
  const goToCard = (index) => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const card = carousel.children[index];

    card.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  // Previous
  const previousCard = () => {
    const index =
      activeIndex === 0
        ? doctors.length - 1
        : activeIndex - 1;

    goToCard(index);
  };

  // Next
  const nextCard = () => {
    const index =
      activeIndex === doctors.length - 1
        ? 0
        : activeIndex + 1;

    goToCard(index);
  };

  // Mouse drag
  const handlePointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    if (e.target.closest("a, button")) return;

    const carousel = carouselRef.current;

    dragRef.current = {
      startX: e.clientX,
      scrollLeft: carousel.scrollLeft,
      moved: false,
    };

    setIsDragging(true);

    carousel.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current) return;

    const carousel = carouselRef.current;

    const distance = e.clientX - dragRef.current.startX;

    if (Math.abs(distance) > 5) {
      dragRef.current.moved = true;
    }

    carousel.scrollLeft =
      dragRef.current.scrollLeft - distance;
  };

  const handlePointerUp = () => {
    if (!dragRef.current) return;

    dragRef.current = null;
    setIsDragging(false);
    updateActiveCard();
  };

  return (
    <section className="overflow-hidden bg-[#F3F7F3] py-20">

      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* HEADER */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#087F6C]">
              Meet Our Specialists
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#102719] sm:text-4xl">
              Our Expert Doctors
            </h2>

            <p className="mt-4 max-w-xl text-gray-500">
              Meet our experienced healthcare professionals
              dedicated to providing you with the best care.
            </p>

          </div>

          <Link
            to="/doctors"
            className="flex items-center gap-2 font-semibold text-[#087F6C] transition hover:gap-3"
          >
            View All Doctors
            <ArrowRight size={18} />
          </Link>

        </div>

        {/* CAROUSEL */}
        <div className="relative">

          {/* LEFT BUTTON */}
          <button
            onClick={previousCard}
            aria-label="Previous doctor"
            className="absolute -left-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#102719] shadow-lg transition hover:bg-[#C6F367] md:flex"
          >
            <ChevronLeft size={25} />
          </button>

          {/* RIGHT BUTTON */}
          <button
            onClick={nextCard}
            aria-label="Next doctor"
            className="absolute -right-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#102719] shadow-lg transition hover:bg-[#C6F367] md:flex"
          >
            <ChevronRight size={25} />
          </button>

          {/* CARDS */}
          <div
            ref={carouselRef}
            onScroll={updateActiveCard}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-[calc(50%-140px)] pb-8 pt-4 scrollbar-hide sm:px-[calc(50%-160px)] ${
              isDragging
                ? "cursor-grabbing select-none"
                : "cursor-grab"
            }`}
            style={{
              touchAction: "pan-x",
              scrollbarWidth: "none",
            }}
          >

            {doctors.map((doctor, index) => (

              <article
                key={doctor.id}
                className={`w-[280px] flex-none snap-center overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md transition-all duration-300 sm:w-[320px] ${
                  activeIndex === index
                    ? "scale-100 opacity-100 shadow-xl"
                    : "scale-[0.94] opacity-70"
                }`}
              >

                {/* IMAGE */}
                <div className="relative h-[280px] overflow-hidden bg-[#EAF5EF]">

                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    draggable="false"
                    className={`h-full w-full object-cover transition-transform duration-500 hover:scale-105 ${
                      doctor.id === 3
                        ? "object-[center_15%]"
                        : "object-top"
                    }`}
                  />

                  {/* SPECIALTY */}
                  <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#087F6C] shadow">
                    {doctor.specialty}
                  </span>

                </div>

                {/* CONTENT */}
                <div className="p-6">

                  <div className="flex items-center justify-between">

                    <span className="text-sm text-gray-500">
                      {doctor.experience}
                    </span>

                    <div className="flex items-center gap-1 text-sm font-bold text-[#D99A24]">
                      <Star
                        size={16}
                        fill="currentColor"
                      />
                      {doctor.rating}
                    </div>

                  </div>

                  <h3 className="mt-4 text-xl font-bold text-[#102719]">
                    {doctor.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {doctor.reviews} Patient Reviews
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-5">

                    <div>
                      <p className="text-xs text-gray-400">
                        Consultation Fee
                      </p>

                      <p className="mt-1 text-xl font-bold text-[#087F6C]">
                        ₹{doctor.fee}
                      </p>
                    </div>

                    <Link
                      to={`/doctor/${doctor.id}`}
                      className="flex items-center gap-2 rounded-xl bg-[#087F6C] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#065F52]"
                    >
                      View Profile
                      <ArrowRight size={16} />
                    </Link>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </div>

        {/* DOT NAVIGATION */}
        <div className="mt-5 flex items-center justify-center gap-3">

          {doctors.map((doctor, index) => (

            <button
              key={doctor.id}
              onClick={() => goToCard(index)}
              aria-label={`Go to ${doctor.name}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-9 bg-[#087F6C]"
                  : "w-2.5 bg-[#087F6C]/25 hover:bg-[#087F6C]/60"
              }`}
            />

          ))}

        </div>

      </div>

    </section>
  );
}