import { useParams, Link } from "react-router-dom";
import {
  Star,
  CalendarDays,
  ArrowLeft,
  Clock,
  ShieldCheck
} from "lucide-react";

import { doctors } from "../data";

export default function DoctorDetails() {
  const { id } = useParams();

  const doctor = doctors.find(
    (item) => String(item.id) === String(id)
  );

  if (!doctor) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5">
        <h2 className="text-2xl font-bold text-[#102719]">
          Doctor Not Found
        </h2>

        <Link
          to="/doctors"
          className="mt-5 rounded-full bg-[#C6F367] px-6 py-3 text-sm font-bold text-[#102719]"
        >
          Back to Doctors
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#F5F7F5] px-5 py-16">

      <div className="mx-auto max-w-6xl">

        <Link
          to="/doctors"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#006B5F]"
        >
          <ArrowLeft size={17} />
          Back to Doctors
        </Link>

        <div className="grid overflow-hidden rounded-3xl bg-white shadow-sm md:grid-cols-2">

          {/* DOCTOR IMAGE */}

          <div className="h-[450px] overflow-hidden md:h-full">

            <img
              src={doctor.image}
              alt={doctor.name}
              className="h-full w-full object-cover object-top"
            />

          </div>

          {/* DOCTOR INFORMATION */}

          <div className="p-8 md:p-12">

            <span className="rounded-full bg-[#C6F367] px-4 py-2 text-xs font-bold text-[#102719]">
              Verified Doctor
            </span>

            <h1 className="mt-6 text-3xl font-bold text-[#102719] md:text-4xl">
              {doctor.name}
            </h1>

            <p className="mt-3 font-semibold text-[#008577]">
              {doctor.specialty}
            </p>

            <div className="mt-5 flex items-center gap-2">
              <Star
                size={18}
                fill="#EAB308"
                className="text-yellow-500"
              />

              <span className="text-sm font-bold text-gray-700">
                {doctor.rating || "4.9"}
              </span>

              <span className="text-sm text-gray-400">
                ({doctor.reviews || 100} Reviews)
              </span>
            </div>

            <div className="my-8 grid grid-cols-2 gap-4">

              <div className="rounded-xl bg-[#EAF5EF] p-4">
                <Clock className="mb-2 text-[#008577]" />
                <p className="text-xs text-gray-500">
                  Experience
                </p>
                <p className="mt-1 font-bold text-[#102719]">
                  {doctor.experience || "8 Years"}
                </p>
              </div>

              <div className="rounded-xl bg-[#EAF5EF] p-4">
                <ShieldCheck className="mb-2 text-[#008577]" />
                <p className="text-xs text-gray-500">
                  Consultation Fee
                </p>
                <p className="mt-1 font-bold text-[#102719]">
                  ₹{doctor.fee || 500}
                </p>
              </div>

            </div>

            <p className="text-sm leading-7 text-gray-500">
              Book a consultation with {doctor.name} and get
              professional healthcare guidance. Choose your
              preferred appointment date and continue booking.
            </p>

            <Link
              to={`/appointment?doctorId=${doctor.id}`}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[#087F6C] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#006B5F]"
            >
              <CalendarDays size={18} />
              Book Appointment
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}