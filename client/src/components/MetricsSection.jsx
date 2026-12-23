import {
  Users,
  Stethoscope,
  CalendarCheck,
  Heart
} from "lucide-react";

const metrics = [
  {
    icon: Users,
    number: "10K+",
    label: "Happy Patients"
  },
  {
    icon: Stethoscope,
    number: "450+",
    label: "Medical Professionals"
  },
  {
    icon: CalendarCheck,
    number: "25K+",
    label: "Appointments"
  },
  {
    icon: Heart,
    number: "30+",
    label: "Specialties"
  }
];

export default function MetricsSection() {
  return (
    <section className="bg-[#C6F367] px-5 py-16 md:py-20">

      <div className="mx-auto max-w-6xl">

        <div className="mb-10 text-center">

          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#365B32]">
            CareSync in Numbers
          </p>

          <h2 className="mx-auto max-w-lg font-display text-3xl font-bold leading-tight text-[#102719] md:text-4xl">
            Making a difference in healthcare.
          </h2>

        </div>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-6">

          {metrics.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex flex-col items-center text-center"
              >

                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#102719]/10">

                  <Icon
                    size={23}
                    strokeWidth={1.8}
                    className="text-[#102719]"
                  />

                </div>

                <h3 className="font-display text-3xl font-bold text-[#102719] md:text-4xl">
                  {item.number}
                </h3>

                <p className="mt-2 text-xs font-medium text-[#365B32] md:text-sm">
                  {item.label}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}