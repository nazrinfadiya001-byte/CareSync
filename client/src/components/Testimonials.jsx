import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Patient",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    review:
      "Booking an appointment was simple and convenient. I could find the right specialist without any hassle.",
  },
  {
    name: "David Mathew",
    role: "Patient",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    review:
      "The platform made it easier to explore doctors and manage my appointment details.",
  },
  {
    name: "Ananya Roy",
    role: "Patient",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    review:
      "A clean and easy-to-use healthcare platform. I really liked how simple the booking process was.",
  },
];

export default function Testimonials() {
  return (
    <section className="w-full bg-white px-4 py-16 md:px-8 md:py-20">
      <div className="mx-auto w-full max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-block text-sm font-bold uppercase tracking-widest text-[#087F6C]">
            Patient Experiences
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#102719] md:text-4xl">
            Stories that inspire better care.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#687571] md:text-base">
            Discover how a simpler healthcare experience can make a difference.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="flex h-full min-h-[300px] flex-col rounded-2xl border border-[#e3ebe6] bg-[#f8faf9] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-7"
            >
              {/* Quote Icon */}
              <Quote
                size={26}
                className="shrink-0 text-[#087F6C]"
              />

              {/* Stars */}
              <div className="mt-5 flex gap-1 text-yellow-500">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    fill="currentColor"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="mt-5 flex-1 text-sm leading-7 text-[#52615b]">
                "{item.review}"
              </p>

              {/* Patient Details */}
              <div className="mt-7 flex items-center gap-3 border-t border-[#e3ebe6] pt-5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-12 w-12 shrink-0 rounded-full border-2 border-white object-cover shadow-sm"
                />

                <div>
                  <h3 className="text-sm font-bold text-[#102719]">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs text-[#687571]">
                    {item.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}