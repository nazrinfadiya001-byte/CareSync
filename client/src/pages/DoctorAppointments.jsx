import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  UserRound,
  Phone,
  Mail,
  FileText,
  CheckCircle2,
  ClipboardList,
  X,
  Save,
  Stethoscope,
} from "lucide-react";

import {
  readBookings,
  saveBookings,
  formatDate,
} from "../utils";

export default function DoctorAppointments() {
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showPrescription, setShowPrescription] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    diagnosis: "",
    medicines: "",
    instructions: "",
    tests: "",
    followUp: "",
  });

  useEffect(() => {
    setBookings(readBookings());

    const updateBookings = () => {
      setBookings(readBookings());
    };

    window.addEventListener("bookingsUpdated", updateBookings);
    window.addEventListener("storage", updateBookings);

    return () => {
      window.removeEventListener(
        "bookingsUpdated",
        updateBookings
      );

      window.removeEventListener("storage", updateBookings);
    };
  }, []);

  const requestedCount = bookings.filter(
    (booking) => booking.status === "Requested"
  ).length;

  const acceptedCount = bookings.filter(
    (booking) => booking.status === "Accepted"
  ).length;

  const completedCount = bookings.filter(
    (booking) => booking.status === "Completed"
  ).length;

  // Accept appointment
  const acceptAppointment = (bookingId) => {
    const updated = bookings.map((booking) =>
      booking.id === bookingId
        ? { ...booking, status: "Accepted" }
        : booking
    );

    saveBookings(updated);
    setBookings(updated);
  };

  // Open prescription form
  const openPrescription = (booking) => {
    setSelectedBooking(booking);

    const prescription = booking.prescription || {};

    const existingMedicines = Array.isArray(
      prescription.medicines
    )
      ? prescription.medicines
          .map((medicine) =>
            typeof medicine === "string"
              ? medicine
              : [
                  medicine.name,
                  medicine.dosage,
                  medicine.duration,
                  medicine.instructions,
                ]
                  .filter(Boolean)
                  .join(" - ")
          )
          .join("\n")
      : "";

    setForm({
      diagnosis: prescription.diagnosis || "",
      medicines: existingMedicines,
      instructions: prescription.instructions || "",
      tests: Array.isArray(prescription.tests)
        ? prescription.tests.join("\n")
        : prescription.tests || "",
      followUp: prescription.followUp || "",
    });

    setMessage("");
    setShowPrescription(true);
  };

  // Submit prescription
  const submitPrescription = (e) => {
    e.preventDefault();

    if (
      !form.diagnosis.trim() ||
      !form.medicines.trim() ||
      !form.instructions.trim()
    ) {
      setMessage(
        "Please enter diagnosis, medicines and instructions."
      );
      return;
    }

    const medicineList = form.medicines
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    const testList = form.tests
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    const updated = bookings.map((booking) => {
      if (booking.id !== selectedBooking.id) {
        return booking;
      }

      return {
        ...booking,

        status: "Completed",

        prescription: {
          diagnosis: form.diagnosis.trim(),

          // Stored as strings. Patient page supports
          // both strings and medicine objects.
          medicines: medicineList,

          instructions: form.instructions.trim(),

          tests: testList,

          followUp: form.followUp.trim(),

          doctorName:
            booking.doctorName || "CareSync Doctor",

          issuedAt: new Date().toISOString(),
        },
      };
    });

    saveBookings(updated);
    setBookings(updated);

    setShowPrescription(false);
    setSelectedBooking(null);
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* HEADER */}
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-[#087F6C]">
            Doctor Dashboard
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#102D22] mt-3">
            Patient Appointments
          </h1>

          <p className="text-gray-500 mt-3">
            Manage appointment requests and provide patient prescriptions.
          </p>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">

          <StatCard
            title="Requested"
            count={requestedCount}
            icon={<CalendarDays />}
          />

          <StatCard
            title="Accepted"
            count={acceptedCount}
            icon={<CheckCircle2 />}
          />

          <StatCard
            title="Completed"
            count={completedCount}
            icon={<FileText />}
          />

        </div>

        {/* APPOINTMENTS */}
        <div className="space-y-5">

          {bookings.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center">
              <CalendarDays
                size={45}
                className="mx-auto text-[#087F6C]"
              />

              <h2 className="text-xl font-bold text-[#102D22] mt-4">
                No Appointments Yet
              </h2>

              <p className="text-gray-500 mt-2">
                Patient appointments will appear here.
              </p>
            </div>
          ) : (
            bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-2xl border border-gray-100 p-5 md:p-7 shadow-sm"
              >

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">

                  {/* PATIENT DETAILS */}
                  <div className="flex gap-4">

                    <div className="w-14 h-14 rounded-2xl bg-[#EAF5EF] flex items-center justify-center shrink-0">
                      <UserRound
                        size={27}
                        className="text-[#087F6C]"
                      />
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-[#102D22]">
                        {booking.patientName || "Patient"}
                      </h2>

                      <p className="text-sm text-gray-500 mt-1">
                        {booking.email}
                      </p>

                      <p className="text-sm text-gray-500 mt-1">
                        {booking.phone}
                      </p>

                      <p className="text-sm text-[#087F6C] font-semibold mt-2">
                        {booking.treatment || booking.specialty}
                      </p>
                    </div>

                  </div>

                  {/* STATUS */}
                  <StatusBadge status={booking.status} />

                </div>

                {/* APPOINTMENT INFORMATION */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 bg-[#F5F6F8] rounded-xl p-4">

                  <Info
                    icon={<CalendarDays size={17} />}
                    label="Appointment Date"
                    value={formatDate(booking.date)}
                  />

                  <Info
                    icon={<Clock size={17} />}
                    label="Appointment Time"
                    value={booking.time || "Not specified"}
                  />

                  <Info
                    icon={<Stethoscope size={17} />}
                    label="Doctor"
                    value={booking.doctorName || "CareSync Doctor"}
                  />

                </div>

                {booking.reason && (
                  <div className="mt-5">
                    <p className="text-sm font-bold text-[#102D22]">
                      Patient's Reason
                    </p>

                    <p className="text-sm text-gray-500 mt-2 leading-6">
                      {booking.reason}
                    </p>
                  </div>
                )}

                {/* ACTIONS */}
                <div className="flex flex-wrap gap-3 mt-6">

                  {booking.status === "Requested" && (
                    <button
                      onClick={() =>
                        acceptAppointment(booking.id)
                      }
                      className="bg-[#087F6C] text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-[#102D22] transition"
                    >
                      Accept Appointment
                    </button>
                  )}

                  {(booking.status === "Accepted" ||
                    booking.status === "Completed") && (
                    <button
                      onClick={() =>
                        openPrescription(booking)
                      }
                      className="inline-flex items-center gap-2 bg-[#C6F367] text-[#102D22] px-5 py-3 rounded-xl text-sm font-bold hover:bg-[#b5ec50] transition"
                    >
                      <FileText size={17} />

                      {booking.prescription
                        ? "Edit Prescription"
                        : "Add Prescription"}
                    </button>
                  )}

                  {booking.prescription && (
                    <span className="inline-flex items-center gap-2 text-sm text-[#087F6C] font-semibold px-3 py-3">
                      <CheckCircle2 size={17} />
                      Prescription Submitted
                    </span>
                  )}

                </div>

              </div>
            ))
          )}

        </div>
      </div>

      {/* PRESCRIPTION MODAL */}
      {showPrescription && selectedBooking && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 md:p-8">

            <div className="flex justify-between items-center mb-6">

              <div>
                <p className="text-sm text-[#087F6C] font-bold">
                  DOCTOR PRESCRIPTION
                </p>

                <h2 className="text-2xl font-bold text-[#102D22] mt-1">
                  Add Prescription
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Patient: {selectedBooking.patientName}
                </p>
              </div>

              <button
                onClick={() => setShowPrescription(false)}
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X size={20} />
              </button>

            </div>

            <form onSubmit={submitPrescription} className="space-y-5">

              <FormField
                label="Diagnosis"
                value={form.diagnosis}
                onChange={(value) =>
                  setForm({ ...form, diagnosis: value })
                }
                placeholder="Enter patient diagnosis"
              />

              <div>
                <label className="block text-sm font-semibold text-[#102D22] mb-2">
                  Prescribed Medicines
                </label>

                <textarea
                  rows="4"
                  value={form.medicines}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      medicines: e.target.value,
                    })
                  }
                  placeholder={
                    "Enter one medicine per line\nExample: Medicine name, dosage and duration"
                  }
                  className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-[#087F6C] resize-none"
                />

                <p className="text-xs text-gray-400 mt-2">
                  Enter each prescribed medicine on a separate line.
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#102D22] mb-2">
                  Doctor's Instructions
                </label>

                <textarea
                  rows="4"
                  value={form.instructions}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      instructions: e.target.value,
                    })
                  }
                  placeholder="Enter instructions for the patient"
                  className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-[#087F6C] resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#102D22] mb-2">
                  Recommended Tests
                </label>

                <textarea
                  rows="3"
                  value={form.tests}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      tests: e.target.value,
                    })
                  }
                  placeholder="Enter recommended tests, one per line"
                  className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-[#087F6C] resize-none"
                />
              </div>

              <FormField
                label="Follow-up Date / Advice"
                value={form.followUp}
                onChange={(value) =>
                  setForm({ ...form, followUp: value })
                }
                placeholder="Example: After 30 days"
              />

              {message && (
                <p className="text-sm text-red-500">
                  {message}
                </p>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#087F6C] text-white py-4 rounded-xl font-bold hover:bg-[#102D22] transition"
              >
                <Save size={18} />
                Submit Prescription
              </button>

            </form>

          </div>
        </div>
      )}
    </div>
  );
}

// STAT CARD
function StatCard({ title, count, icon }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-gray-500">{title}</p>

          <h2 className="text-3xl font-bold text-[#102D22] mt-2">
            {count}
          </h2>
        </div>

        <div className="w-12 h-12 rounded-xl bg-[#EAF5EF] flex items-center justify-center text-[#087F6C]">
          {icon}
        </div>

      </div>
    </div>
  );
}

// INFO
function Info({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="text-[#087F6C]">{icon}</div>

      <div>
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-sm font-semibold text-[#102D22] mt-1">
          {value || "Not available"}
        </p>
      </div>
    </div>
  );
}

// STATUS
function StatusBadge({ status }) {
  const styles = {
    Requested: "bg-yellow-100 text-yellow-700",
    Accepted: "bg-blue-100 text-blue-700",
    Completed: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`px-4 py-2 rounded-full text-xs font-bold w-fit ${
        styles[status] || "bg-gray-100 text-gray-600"
      }`}
    >
      {status || "Requested"}
    </span>
  );
}

// FORM FIELD
function FormField({
  label,
  value,
  onChange,
  placeholder,
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#102D22] mb-2">
        {label}
      </label>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#087F6C]"
      />
    </div>
  );
}