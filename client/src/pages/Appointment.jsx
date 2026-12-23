
import { useState } from "react";
import { doctors } from "../data";
import { readBookings, saveBookings } from "../utils";
import {
  CalendarDays,
  Clock,
  UserRound,
  Mail,
  Phone,
  Stethoscope,
  FileText,
  CheckCircle2,
} from "lucide-react";

export default function Appointment() {
  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  )
    .toISOString()
    .split("T")[0];

  const [form, setForm] = useState({
    patientName: "",
    email: "",
    phone: "",
    doctorId: "",
    date: "",
    time: "",
    reason: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccess("");
  };

  const validate = () => {
    const newErrors = {};

    if (!form.patientName.trim()) {
      newErrors.patientName = "Patient name is required";
    } else if (form.patientName.trim().length < 3) {
      newErrors.patientName = "Name must contain at least 3 characters";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number";
    }

    if (!form.doctorId) {
      newErrors.doctorId = "Please select a doctor";
    }

    if (!form.date) {
      newErrors.date = "Please select an appointment date";
    } else if (form.date < localToday) {
      newErrors.date = "Past dates are not allowed";
    }

    if (!form.time) {
      newErrors.time = "Please select an appointment time";
    }

    if (!form.reason.trim()) {
      newErrors.reason = "Please enter your reason for appointment";
    } else if (form.reason.trim().length < 5) {
      newErrors.reason = "Please enter at least 5 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const selectedDoctor = doctors.find(
      (doctor) => doctor.id === Number(form.doctorId)
    );

    if (!selectedDoctor) {
      setErrors({ doctorId: "Please select a valid doctor" });
      return;
    }

    const existingBookings = readBookings();

    const alreadyBooked = existingBookings.some(
      (booking) =>
        Number(booking.doctorId) === selectedDoctor.id &&
        booking.date === form.date &&
        booking.time === form.time &&
        booking.status !== "Cancelled"
    );

    if (alreadyBooked) {
      setErrors({
        time: "This doctor already has an appointment at this time. Please choose another time.",
      });
      return;
    }

    const newBooking = {
      ...form,
      id: Date.now(),
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      fee: selectedDoctor.fee,
      status: "Requested",
      createdAt: new Date().toISOString(),
    };

    saveBookings([...existingBookings, newBooking]);

    setSuccess("Your appointment has been booked successfully!");

    setForm({
      patientName: "",
      email: "",
      phone: "",
      doctorId: "",
      date: "",
      time: "",
      reason: "",
    });

    setErrors({});
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white px-4 py-3.5 text-sm outline-none transition
    ${
      errors[field]
        ? "border-red-400 focus:ring-2 focus:ring-red-100"
        : "border-gray-200 focus:border-[#087F6C] focus:ring-2 focus:ring-[#087F6C]/10"
    }`;

  const ErrorMessage = ({ name }) =>
    errors[name] ? (
      <p className="mt-1.5 text-xs font-medium text-red-500">
        {errors[name]}
      </p>
    ) : null;

  return (
    <section className="min-h-screen bg-[#F5F8F5] px-4 py-14 md:px-8">
      <div className="mx-auto max-w-5xl">

        <div className="mb-10 text-center">
          <span className="rounded-full bg-[#E5F3E9] px-4 py-2 text-xs font-bold tracking-wider text-[#087F6C]">
            CARESYNC APPOINTMENT
          </span>

          <h1 className="mt-5 text-3xl font-bold text-[#102719] md:text-4xl">
            Book Your Appointment
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Schedule your consultation with our experienced doctors.
          </p>
        </div>

        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm md:p-10">

          {success && (
            <div className="mb-7 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
              <CheckCircle2 size={20} />
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid gap-6 md:grid-cols-2">

              {/* Patient Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#102719]">
                  Patient Name *
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="patientName"
                    placeholder="Enter your full name"
                    value={form.patientName}
                    onChange={handleChange}
                    className={`${inputClass("patientName")} pl-11`}
                  />
                </div>

                <ErrorMessage name="patientName" />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#102719]">
                  Email Address *
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="example@gmail.com"
                    value={form.email}
                    onChange={handleChange}
                    className={`${inputClass("email")} pl-11`}
                  />
                </div>

                <ErrorMessage name="email" />
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#102719]">
                  Phone Number *
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="10 digit mobile number"
                    value={form.phone}
                    onChange={(e) => {
                      const value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);

                      handleChange({
                        target: {
                          name: "phone",
                          value,
                        },
                      });
                    }}
                    maxLength={10}
                    className={`${inputClass("phone")} pl-11`}
                  />
                </div>

                <ErrorMessage name="phone" />
              </div>

              {/* Doctor */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#102719]">
                  Select Doctor *
                </label>

                <div className="relative">
                  <Stethoscope
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <select
                    name="doctorId"
                    value={form.doctorId}
                    onChange={handleChange}
                    className={`${inputClass("doctorId")} appearance-none pl-11`}
                  >
                    <option value="">Choose a doctor</option>

                    {doctors.map((doctor) => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.name} - {doctor.specialty}
                      </option>
                    ))}
                  </select>
                </div>

                <ErrorMessage name="doctorId" />
              </div>

              {/* Date */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#102719]">
                  Appointment Date *
                </label>

                <div className="relative">
                  <CalendarDays
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="date"
                    name="date"
                    min={localToday}
                    value={form.date}
                    onChange={handleChange}
                    className={`${inputClass("date")} pl-11`}
                  />
                </div>

                <ErrorMessage name="date" />
              </div>

              {/* Time */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#102719]">
                  Appointment Time *
                </label>

                <div className="relative">
                  <Clock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <select
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    className={`${inputClass("time")} appearance-none pl-11`}
                  >
                    <option value="">Choose a time</option>
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                  </select>
                </div>

                <ErrorMessage name="time" />
              </div>

            </div>

            {/* Reason */}
            <div className="mt-6">
              <label className="mb-2 block text-sm font-semibold text-[#102719]">
                Reason for Appointment *
              </label>

              <div className="relative">
                <FileText
                  size={18}
                  className="absolute left-4 top-4 text-gray-400"
                />

                <textarea
                  name="reason"
                  rows="4"
                  placeholder="Describe your health concern..."
                  value={form.reason}
                  onChange={handleChange}
                  className={`${inputClass("reason")} resize-none pl-11`}
                />
              </div>

              <ErrorMessage name="reason" />
            </div>

            <button
              type="submit"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#087F6C] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#065F52] md:w-auto md:min-w-56"
            >
              <CalendarDays size={18} />
              Book Appointment
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}
