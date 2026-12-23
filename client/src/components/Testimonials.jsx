import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Patient",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    review:
      "Booking an appointment was simple and convenient. I could find the right specialist without any hassle."
  },
  {
    name: "David Mathew",
    role: "Patient",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    review:
      "The platform made it easier to explore doctors and manage my appointment details."
  },
  {
    name: "Ananya Roy",
    role: "Patient",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    review:
      "A clean and easy-to-use healthcare platform. I really liked how simple the booking process was."
  }
];

export default function Testimonials() {
  return (
    <section className="section-space bg-white">
      <div className="container-page">
        <div className="text-center">
          <span className="section-label">Patient experiences</span>
          <h2 className="section-title mx-auto mt-4">
            Stories that inspire better care.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#687571]">
            Discover how a simpler healthcare experience can make a difference.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl border border-[#e3ebe6] bg-[#f8faf9] p-6"
            >
              <Quote size={25} className="text-[#0b927c]" />

              <div className="mt-4 flex gap-1 text-yellow-500">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={14} fill="currentColor" />
                ))}
              </div>

              <p className="mt-4 min-h-24 text-sm leading-7 text-[#52615b]">
                "{item.review}"
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-[#e3ebe6] pt-5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-sm font-bold">{item.name}</h3>
                  <p className="text-xs text-[#687571]">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}