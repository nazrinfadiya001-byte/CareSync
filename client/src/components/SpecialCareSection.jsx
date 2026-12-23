import { Play, ArrowUpRight } from "lucide-react";

export default function SpecialCareSection() {
  return (
    <section
      id="special-care"
      className="overflow-hidden bg-[#F5F6F8] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        <div className="grid items-center gap-8 lg:grid-cols-12">

          {/* LEFT SIDE */}

          <div className="lg:col-span-6">

            <span className="inline-flex rounded-full bg-[#C6F367] px-4 py-2 text-xs font-bold text-[#102719]">
              Why Choose Us
            </span>

            <h2 className="mt-5 max-w-xl font-display text-4xl font-bold leading-[1.12] tracking-tight text-[#101414] md:text-5xl">
              Empower Health
              <br />
              Lives{" "}
              <span className="relative inline-block font-normal">
                Expert
                <span className="absolute bottom-0 left-0 h-[5px] w-full rounded-full bg-[#C6F367]" />
              </span>{" "}
              <span>Care</span>
            </h2>

            {/* BIG IMAGE */}

            <div className="mt-12 overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85"
                alt="Doctors discussing patient care"
                className="h-[300px] w-full object-cover transition duration-500 hover:scale-105 md:h-[380px]"
              />
            </div>

          </div>

          {/* MIDDLE SIDE */}

          <div className="lg:col-span-3 lg:pt-16">

            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=800&q=85"
                alt="Doctor consulting with patient"
                className="h-[250px] w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>

            <div className="mt-6">

              <h3 className="font-display text-xl font-bold leading-snug text-[#101414]">
                Enhancing Lives Through Expert Care
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#666D6B]">
                Healthcare is a vital aspect of maintaining overall
                well-being. CareSync connects you with trusted medical
                professionals and quality healthcare services.
              </p>

              <a
                href="/doctors"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#006B5F] hover:text-[#008577]"
              >
                Explore Doctors
                <ArrowUpRight size={17} />
              </a>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="lg:col-span-3">

            <div className="group relative overflow-hidden rounded-2xl">

              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=85"
                alt="Professional doctors working together"
                className="h-[430px] w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/10">

                <button
                  type="button"
                  aria-label="Healthcare video preview"
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C6F367] text-[#102719] shadow-xl transition duration-300 hover:scale-110"
                >
                  <Play size={23} fill="currentColor" />
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}