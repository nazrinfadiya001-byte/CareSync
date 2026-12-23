import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  CalendarDays,
  UserRound,
  Stethoscope,
  ArrowRight,
  ShieldCheck,
  Clock,
  HeartPulse
} from "lucide-react";

export default function BookingSection() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    date: "",
    consultationType: "General Consultation"
  });

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    navigate("/appointment", {
      state: formData
    });
  };

  return (
    <section className="bg-[#EAF5EF] px-5 py-16 md:py-24">

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">

        {/* LEFT CONTENT */}

        <div>

          <span className="inline-flex items-center gap-2 rounded-full bg-[#C6F367] px-4 py-2 text-xs font-bold text-[#102719]">
            <HeartPulse size={15} />
            BOOK YOUR VISIT
          </span>

          <h2 className="mt-6 max-w-xl font-display text-4xl font-bold leading-[1.15] tracking-tight text-[#102719] md:text-5xl">
            Your next step towards better health starts here.
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-[#64736D] md:text-base">
            Finding the right care should be simple. Discover a specialist
            and schedule an appointment at a time that works for you.
            Your health journey starts with one simple step.
          </p>

          {/* IMAGE */}

          <div className="group relative mt-9 overflow-hidden rounded-2xl">

            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=90"
              alt="Professional female doctor in a medical clinic"
              className="h-[280px] w-full object-cover object-top transition duration-700 group-hover:scale-105 md:h-[340px]"
            />

            {/* IMAGE OVERLAY */}

            <div className="absolute inset-0 bg-gradient-to-t from-[#102719]/60 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-xl border border-white/30 bg-white/90 p-3 shadow-lg backdrop-blur-md">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C6F367] text-[#006B5F]">
                <ShieldCheck size={21} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#102719]">
                  Trusted Healthcare
                </p>

                <p className="text-xs text-gray-500">
                  Care you can count on
                </p>
              </div>

            </div>

          </div>

          {/* FEATURES */}

          <div className="mt-6 flex flex-wrap gap-6">

            <div className="flex items-center gap-2 text-xs font-semibold text-[#365B32]">
              <ShieldCheck size={17} />
              Verified Doctors
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-[#365B32]">
              <Clock size={17} />
              Easy Booking
            </div>

          </div>

        </div>

        {/* RIGHT BOOKING FORM */}

        <div className="rounded-3xl border border-white bg-white p-6 shadow-[0_15px_50px_rgba(0,80,60,0.08)] md:p-9">

          {/* FORM HEADER */}

          <div className="mb-8">

            <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#008577]">
              APPOINTMENT REQUEST
            </p>

            <h3 className="mt-3 font-display text-2xl font-bold text-[#102719] md:text-3xl">
              Book an appointment
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Fill in the details to continue.
            </p>

          </div>

          {/* FORM */}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* NAME */}

            <div>

              <label className="field-label">
                Your name
              </label>

              <div className="relative">

                <UserRound
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#008577]"
                />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="form-control !mt-2 !rounded-xl !py-3 !pl-11"
                  required
                />

              </div>

            </div>

            {/* DATE */}

            <div>

              <label className="field-label">
                Preferred date
              </label>

              <div className="relative">

                <CalendarDays
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#008577]"
                />

                <input
                  type="date"
                  name="date"
                  min={today}
                  value={formData.date}
                  onChange={handleChange}
                  className="form-control !mt-2 !rounded-xl !py-3 !pl-11"
                  required
                />

              </div>

            </div>

            {/* CONSULTATION TYPE */}

            <div>

              <label className="field-label">
                Consultation type
              </label>

              <div className="relative">

                <Stethoscope
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#008577]"
                />

                <select
                  name="consultationType"
                  value={formData.consultationType}
                  onChange={handleChange}
                  className="form-control !mt-2 !rounded-xl !py-3 !pl-11"
                >
                  <option>General Consultation</option>
                  <option>Cardiology</option>
                  <option>Dermatology</option>
                  <option>Neurology</option>
                  <option>Pediatrics</option>
                  <option>Orthopedics</option>
                  <option>Dental Care</option>
                </select>

              </div>

            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#087F6C] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#087F6C]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#006B5F]"
            >
              Continue Booking

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />

            </button>

          </form>

          <p className="mt-5 text-center text-xs leading-5 text-gray-400">
            You can review your appointment details before confirming.
          </p>

        </div>

      </div>

    </section>
  );
}