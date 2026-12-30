import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  Phone,
  Stethoscope,
  CalendarDays,
  Clock,
  FileText,
  HeartPulse,
  ClipboardList,
  CheckCircle2,
  XCircle,
  X,
  ArrowRight,
} from "lucide-react";

import { doctors } from "../data";
import { readBookings, saveBookings } from "../utils";

// Available categories and treatments
const categoryTreatments = {
  Allopathy: [
    "General Medicine",
    "Cardiology",
    "Neurology",
    "Dermatology",
    "Orthopedics",
    "Pediatrics",
    "Gynecology",
  ],

  Ayurveda: [
    "Panchakarma",
    "Ayurvedic Consultation",
    "Pain Management",
  ],

  Homeopathy: [
    "General Homeopathy",
    "Skin Treatment",
    "Allergy Treatment",
  ],

  Physiotherapy: [
    "Sports Physiotherapy",
    "Pain Rehabilitation",
    "Spine Therapy",
  ],

  Naturopathy: [
    "Natural Healing",
    "Yoga Therapy",
    "Detox Therapy",
  ],

  Nutritionist: [
    "Weight Management",
    "Diet Consultation",
    "Nutrition Assessment",
  ],
};

const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

export default function Appointment() {
  const [formData, setFormData] = useState({
    patientName: "",
    email: "",
    phone: "",
    category: "",
    treatment: "",
    doctor: "",
    date: "",
    time: "",
    reason: "",
  });

  const [message, setMessage] = useState("");

  // Filter doctors according to selected treatment
  const filteredDoctors = doctors.filter((doctor) => {
    const doctorCategory = doctor.category || "Allopathy";

    return (
      doctorCategory.toLowerCase() ===
        formData.category.toLowerCase() &&
      doctor.specialty.toLowerCase() ===
        formData.treatment.toLowerCase()
    );
  });

  // Normal input handling
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  // Category selection
  const handleCategoryChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      category: e.target.value,
      treatment: "",
      doctor: "",
    }));

    setMessage("");
  };

  // Treatment selection
  const handleTreatmentChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      treatment: e.target.value,
      doctor: "",
    }));

    setMessage("");
  };

  const navigate = useNavigate();

const [result, setResult] = useState(null);

const closeResult = () => {
  const isSuccess = result?.type === "success";

  setResult(null);

  if (isSuccess) {
    navigate("/appointments");
  }
};

  // Submit appointment
const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.patientName.trim()) {
    setResult({
      type: "error",
      title: "Missing Information",
      message: "Please enter your full name.",
    });
    return;
  }

  if (!/^[0-9]{10}$/.test(formData.phone)) {
    setResult({
      type: "error",
      title: "Invalid Phone Number",
      message: "Please enter a valid 10-digit phone number.",
    });
    return;
  }

  if (!formData.doctor) {
    setResult({
      type: "error",
      title: "Doctor Not Selected",
      message: "Please select a doctor before booking.",
    });
    return;
  }

  const selectedDoctor = doctors.find(
    (doctor) => String(doctor.id) === String(formData.doctor)
  );

  if (!selectedDoctor) {
    setResult({
      type: "error",
      title: "Doctor Not Found",
      message: "Please select another doctor.",
    });
    return;
  }

  try {
    const appointment = {
      id: Date.now(),
      patientName: formData.patientName,
      email: formData.email,
      phone: formData.phone,
      category: formData.category,
      treatment: formData.treatment,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      fee: selectedDoctor.fee || 0,
      date: formData.date,
      time: formData.time,
      reason: formData.reason,
      message: formData.reason,
      status: "Requested",
      createdAt: new Date().toISOString(),
    };

    const existingBookings = readBookings();

    saveBookings([...existingBookings, appointment]);

    setFormData({
      patientName: "",
      email: "",
      phone: "",
      category: "",
      treatment: "",
      doctor: "",
      date: "",
      time: "",
      reason: "",
    });

    setResult({
      type: "success",
      title: "Appointment Booked!",
      message:
        "Your appointment request has been submitted successfully. You can track your appointment in Appointment History.",
    });
  } catch (error) {
    console.error("Booking error:", error);

    setResult({
      type: "error",
      title: "Booking Failed",
      message:
        "Something went wrong while booking your appointment. Please try again.",
    });
  }
};
  const inputStyle =
    "w-full h-12 rounded-xl border border-gray-200 bg-white px-4 pl-11 text-sm text-[#102D22] outline-none transition-all placeholder:text-gray-400 focus:border-[#087F6C] focus:ring-2 focus:ring-[#087F6C]/10 disabled:cursor-not-allowed disabled:bg-gray-50";

  const labelStyle =
    "mb-2 block text-sm font-semibold text-[#102D22]";

  return (
    <section className="min-h-screen bg-[#F5F8F5] px-4 py-16">

      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-8 text-center">

          <span className="mb-3 inline-block rounded-full bg-[#C6F367]/30 px-4 py-2 text-xs font-semibold text-[#087F6C]">
            CARESYNC APPOINTMENT
          </span>

          <h1 className="text-3xl font-bold text-[#102D22] md:text-4xl">
            Book Your Appointment
          </h1>

          <p className="mt-3 text-gray-500">
            Schedule your consultation with our experienced doctors.
          </p>

        </div>

        {/* Success Message */}
        {message && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
            <CheckCircle2 size={20} />
            {message}
          </div>
        )}

        {/* Appointment Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] md:p-9"
        >

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            {/* Patient Name */}
            <div>
              <label className={labelStyle}>
                Patient Name <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                <input
                  type="text"
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputStyle}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className={labelStyle}>
                Email Address <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@gmail.com"
                  className={inputStyle}
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className={labelStyle}>
                Phone Number <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");

                    if (value.length <= 10) {
                      setFormData((prev) => ({
                        ...prev,
                        phone: value,
                      }));
                    }
                  }}
                  placeholder="10 digit mobile number"
                  maxLength={10}
                  className={inputStyle}
                  required
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className={labelStyle}>
                Select Category <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <HeartPulse className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleCategoryChange}
                  className={inputStyle}
                  required
                >
                  <option value="">Choose a category</option>

                  {Object.keys(categoryTreatments).map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Treatment */}
            <div>
              <label className={labelStyle}>
                Select Treatment <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <ClipboardList className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                <select
                  name="treatment"
                  value={formData.treatment}
                  onChange={handleTreatmentChange}
                  className={inputStyle}
                  disabled={!formData.category}
                  required
                >
                  <option value="">
                    {formData.category
                      ? "Choose a treatment"
                      : "Select category first"}
                  </option>

                  {categoryTreatments[formData.category]?.map(
                    (treatment) => (
                      <option key={treatment} value={treatment}>
                        {treatment}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>

            {/* Doctor */}
            <div>
              <label className={labelStyle}>
                Select Doctor <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Stethoscope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                <select
                  name="doctor"
                  value={formData.doctor}
                  onChange={handleChange}
                  className={inputStyle}
                  disabled={!formData.treatment}
                  required
                >
                  <option value="">
                    {!formData.treatment
                      ? "Select treatment first"
                      : filteredDoctors.length
                        ? "Choose a doctor"
                        : "No doctors available"}
                  </option>

                  {filteredDoctors.map((doctor) => (
                    <option key={doctor.id} value={String(doctor.id)}>
                      {doctor.name}
                    </option>
                  ))}
                </select>
              </div>

              {formData.treatment && filteredDoctors.length === 0 && (
                <p className="mt-2 text-xs text-amber-600">
                  No doctors are currently registered for this treatment.
                </p>
              )}
            </div>

            {/* Appointment Date */}
            <div>
              <label className={labelStyle}>
                Appointment Date <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toLocaleDateString("en-CA")}
                  className={inputStyle}
                  required
                />
              </div>
            </div>

            {/* Appointment Time */}
            <div>
              <label className={labelStyle}>
                Appointment Time <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className={inputStyle}
                  required
                >
                  <option value="">Choose a time</option>

                  {timeSlots.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>

          </div>

          {/* Reason */}
          <div className="mt-6">

            <label className={labelStyle}>
              Reason for Appointment{" "}
              <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <FileText className="absolute left-4 top-5 text-gray-400" size={18} />

              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                placeholder="Describe your health concern..."
                rows={4}
                className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-11 pr-4 text-sm text-[#102D22] outline-none transition-all placeholder:text-gray-400 focus:border-[#087F6C] focus:ring-2 focus:ring-[#087F6C]/10"
                required
              />
            </div>

          </div>

          {/* Submit */}
          <button
            type="submit"
            className="mt-6 flex h-12 items-center gap-2 rounded-xl bg-[#087F6C] px-7 text-sm font-semibold text-white shadow-lg shadow-[#087F6C]/15 transition-all hover:bg-[#066B5B]"
          >
            <CalendarDays size={18} />
            Book Appointment
          </button>

        </form>

      </div>
      {result && (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#102D22]/60 backdrop-blur-sm p-4">
    <div className="booking-modal relative w-full max-w-md overflow-hidden rounded-[28px] bg-white p-8 text-center shadow-2xl">

      {/* Close button */}
      <button
        onClick={closeResult}
        className="absolute right-5 top-5 rounded-full bg-gray-100 p-2 text-gray-500 transition hover:bg-gray-200 hover:text-gray-900"
        aria-label="Close popup"
      >
        <X size={19} />
      </button>

      {/* Icon */}
      <div
        className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full ${
          result.type === "success"
            ? "bg-[#EAF5EF] text-[#087F6C]"
            : "bg-red-50 text-red-500"
        }`}
      >
        {result.type === "success" ? (
          <CheckCircle2
            size={45}
            strokeWidth={1.8}
            className="success-icon"
          />
        ) : (
          <XCircle
            size={45}
            strokeWidth={1.8}
            className="error-icon"
          />
        )}
      </div>

      {/* Heading */}
      <h2 className="mb-3 text-2xl font-bold text-[#102D22]">
        {result.title}
      </h2>

      {/* Description */}
      <p className="mx-auto mb-8 max-w-sm text-sm leading-7 text-gray-500">
        {result.message}
      </p>

      {/* Action button */}
      <button
        onClick={closeResult}
        className={`flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
          result.type === "success"
            ? "bg-[#087F6C] hover:bg-[#065F52]"
            : "bg-red-500 hover:bg-red-600"
        }`}
      >
        {result.type === "success"
          ? "View Appointment History"
          : "Go Back"}

        {result.type === "success" && (
          <ArrowRight size={19} />
        )}
      </button>

      {result.type === "success" && (
        <p className="mt-4 text-xs text-gray-400">
          Your appointment details are now available.
        </p>
      )}
    </div>
  </div>
)}

    </section>
  );
}