
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Quote,
} from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Patient",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200",
    review:
      "CareSync made finding and booking the right doctor so simple. The entire experience was smooth, convenient, and saved me so much time.",
  },
  {
    name: "David Mathew",
    role: "Patient",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
    review:
      "The doctors were friendly and professional. I could easily find the right specialist and manage my appointments without any difficulty.",
  },
  {
    name: "Ananya Roy",
    role: "Patient",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200",
    review:
      "I had a wonderful experience with CareSync. The booking process was straightforward, and getting access to healthcare professionals was easier than ever.",
  },
  {
    name: "Michael Anderson",
    role: "Patient",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200",
    review:
      "I appreciate how easy it is to compare doctors and choose the right specialist. CareSync has made managing my family's appointments much easier.",
  },
  {
    name: "Priya Sharma",
    role: "Patient",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
    review:
      "The website is clean, easy to use, and very convenient. I found a suitable doctor quickly and booked my consultation without any confusion.",
  },
  {
    name: "James Wilson",
    role: "Doctor",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200",
    review:
      "CareSync provides a convenient platform to connect with patients. Managing appointments and keeping track of consultations feels much more organized.",
  },
  {
    name: "Emily Rose",
    role: "Patient",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200",
    review:
      "I had a smooth booking experience and found the information I needed easily. It is a helpful platform for anyone looking for accessible healthcare.",
  },
  {
    name: "Rahul Menon",
    role: "Patient",
    image: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=200",
    review:
      "The appointment booking process is quick and simple. I really like the clean design and the ability to explore different healthcare specialists in one place.",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeTestimonial = testimonials[activeIndex];

  const previousTestimonial = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextTestimonial = () => {
    setActiveIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="overflow-hidden bg-[#F5F6F8] px-5 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

        {/* LEFT CONTENT */}
        <div>
          <span className="inline-flex rounded-full bg-[#C6F367] px-6 py-2.5 text-sm font-medium text-[#102719]">
            Clients Reviews
          </span>

          <h2 className="mt-7 max-w-lg text-4xl font-bold leading-tight tracking-tight text-[#004B40] sm:text-5xl">
            What Our Users
            <br />
            Are <span className="font-normal">Saying</span>
          </h2>

          <p className="mt-7 max-w-md text-base leading-8 text-gray-500">
            Doctors and patients rely on CareSync for smoother
            consultations, connected appointments, and a better
            healthcare experience every day.
          </p>

          {/* NAVIGATION BUTTONS */}
          <div className="mt-10 flex items-center gap-4">
            <button
              type="button"
              onClick={previousTestimonial}
              aria-label="Previous testimonial"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-[#004B40] text-[#004B40] transition duration-300 hover:bg-[#004B40] hover:text-white"
            >
              <ArrowLeft size={23} />
            </button>

            <button
              type="button"
              onClick={nextTestimonial}
              aria-label="Next testimonial"
              className="flex h-14 w-14 items-center justify-center rounded-full bg-[#004B40] text-white transition duration-300 hover:bg-[#087F6C] hover:scale-105"
            >
              <ArrowRight size={23} />
            </button>
          </div>

          {/* SLIDER INDICATORS */}
          <div className="mt-7 flex flex-wrap items-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show testimonial ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-9 bg-[#004B40]"
                    : "w-2.5 bg-gray-300 hover:bg-[#087F6C]"
                }`}
              />
            ))}
          </div>

          <p className="mt-3 text-xs text-gray-400">
            {activeIndex + 1} of {testimonials.length} reviews
          </p>
        </div>

        {/* RIGHT TESTIMONIAL CARD */}
        <div className="relative">
          <div className="min-h-[390px] rounded-[30px] bg-white px-7 py-9 shadow-sm sm:px-10 sm:py-12 md:min-h-[450px] md:px-14 md:py-14">

            {/* STARS */}
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={21}
                  fill="#F5C400"
                  stroke="#F5C400"
                />
              ))}
            </div>

            {/* REVIEW */}
            <div className="relative mt-8 min-h-[125px]">
              <p
                key={activeIndex}
                className="text-lg leading-9 text-[#555B5B] sm:text-xl"
              >
                {activeTestimonial.review}
              </p>
            </div>

            {/* USER DETAILS */}
            <div className="mt-9 flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-5">
                <img
                  src={activeTestimonial.image}
                  alt={activeTestimonial.name}
                  className="h-16 w-16 shrink-0 rounded-full border border-gray-200 object-cover sm:h-20 sm:w-20"
                />

                <div className="min-w-0">
                  <h3 className="text-xl font-bold text-[#004B40] sm:text-2xl">
                    {activeTestimonial.name}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500 sm:text-base">
                    {activeTestimonial.role}, CareSync
                  </p>
                </div>
              </div>

              <Quote
                size={55}
                fill="#D8E3E0"
                stroke="#D8E3E0"
                className="hidden shrink-0 rotate-180 sm:block"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
