import { Check, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "Free",
    description: "For getting started",
    features: [
      "Create your doctor profile",
      "Manage your profile details",
      "Basic platform access"
    ],
    featured: false
  },
  {
    name: "Professional",
    price: "₹999",
    description: "For growing practices",
    features: [
      "Everything in Basic",
      "Appointment management",
      "Enhanced doctor visibility",
      "Practice management tools"
    ],
    featured: true
  },
  {
    name: "Premium",
    price: "₹1,999",
    description: "For established practices",
    features: [
      "Everything in Professional",
      "Priority profile visibility",
      "Advanced practice insights",
      "Premium support"
    ],
    featured: false
  }
];

export default function SubscriptionPlans() {
  return (
    <section id="for-doctors" className="section-space bg-white">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">For healthcare professionals</span>
          <h2 className="section-title mx-auto mt-4">
            Plans designed for your practice.
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#687571]">
            Choose a plan that suits your practice and professional goals.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-6 ${
                plan.featured
                  ? "border-[#087b68] bg-[#087b68] text-white shadow-xl"
                  : "border-[#e3ebe6] bg-[#f8faf9]"
              }`}
            >
              {plan.featured && (
                <span className="absolute right-5 top-5 rounded-full bg-[#c6f36a] px-3 py-1 text-[10px] font-extrabold text-[#17211f]">
                  POPULAR
                </span>
              )}

              <h3 className="font-display text-xl font-extrabold">
                {plan.name}
              </h3>
              <p className={`mt-2 text-xs ${plan.featured ? "text-white/70" : "text-[#687571]"}`}>
                {plan.description}
              </p>

              <p className="mt-7 font-display text-3xl font-extrabold">
                {plan.price}
                {plan.price !== "Free" && (
                  <span className="text-xs font-medium"> / month</span>
                )}
              </p>

              <div className={`my-6 h-px ${plan.featured ? "bg-white/20" : "bg-[#dce5e0]"}`} />

              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-xs">
                    <Check size={16} className="shrink-0 text-[#c6f36a]" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="/register"
                className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-bold ${
                  plan.featured
                    ? "bg-[#c6f36a] text-[#17211f]"
                    : "bg-[#087b68] text-white"
                }`}
              >
                Get Started <ArrowRight size={15} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}