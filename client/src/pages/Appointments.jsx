import { useEffect, useState } from "react";
import {
  CalendarDays, Clock, Stethoscope, Eye,
  Download, X, FileText
} from "lucide-react";

import { readBookings, formatDate } from "../utils";
import { doctors } from "../data";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    const load = () => setAppointments(readBookings());
    load();

    window.addEventListener("storage", load);
    window.addEventListener("bookingsUpdated", load);

    return () => {
      window.removeEventListener("storage", load);
      window.removeEventListener("bookingsUpdated", load);
    };
  }, []);

  const getDoctor = (booking) =>
    doctors.find(d => String(d.id) === String(booking.doctorId)) || {};

  const safe = (value) =>
    String(value ?? "-").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;"
    })[char]);

  // DOWNLOAD PRESCRIPTION
  const downloadPrescription = (booking) => {
    const p = booking.prescription;
    const d = getDoctor(booking);

    const medicines = (p.medicines || []).map((medicine, i) => {
      const m = typeof medicine === "string"
        ? { name: medicine } : medicine;

      return `
        <div class="medicine">
          <b>${i + 1}. ${safe(m.name)}</b>
          <p>Dosage: ${safe(m.dosage)} | Duration: ${safe(m.duration)}</p>
          <p>${safe(m.instructions)}</p>
        </div>`;
    }).join("");

    const tests = Array.isArray(p.tests)
      ? p.tests.join(", ") : p.tests || "None";

    const win = window.open("", "_blank");
    if (!win) return alert("Please allow pop-ups.");

    win.document.write(`
      <html>
      <head>
        <title>CareSync Prescription</title>
        <style>
          * { box-sizing:border-box; }
          body { margin:0; font-family:Arial; color:#263746; }
          .paper {
            max-width:750px; min-height:275mm; margin:auto;
            padding:25px 35px 60px; position:relative;
          }
          header {
            display:flex; justify-content:space-between;
            border-bottom:3px solid #1686b5;
            padding-bottom:15px; color:#1686b5;
          }
          h2 { margin:0; font-size:23px; }
          .doctor-info { font-size:11px; line-height:1.8; margin-top:8px; }
          .details {
            display:grid; grid-template-columns:1fr 1fr;
            gap:12px; margin-top:22px; font-size:12px;
          }
          .line { border-bottom:1px solid #bbb; padding-bottom:5px; }
          h3 { color:#1686b5; font-size:12px; margin:20px 0 8px; }
          p { font-size:12px; line-height:1.5; margin:5px 0; }
          .medicine { margin-bottom:12px; padding-bottom:8px; border-bottom:1px solid #ddd; }
          .signature { text-align:right; margin-top:35px; font-size:12px; }
          footer {
            position:absolute; bottom:0; left:0; width:100%;
            border-top:3px solid #1686b5; padding:12px 35px;
            color:#1686b5; font-size:11px;
            display:flex; justify-content:space-between;
          }
          @page { size:A4; margin:8mm; }
        </style>
      </head>
      <body>
        <div class="paper">

          <header>
            <div>
              <h2>${safe(p.doctorName || d.name || booking.doctorName)}</h2>
              <div class="doctor-info">
                <b>Specialization:</b> ${safe(d.specialty || booking.specialty)}<br/>
                <b>Qualification:</b> ${safe(d.qualification || d.education || d.degree)}<br/>
                <b>Experience:</b> ${safe(d.experience || d.yearsExperience)}<br/>
                <b>Registration No:</b> ${safe(d.registrationNo || d.registrationNumber)}<br/>
                <b>Rating:</b> ${safe(d.rating)} / 5<br/>
                <b>Reviews:</b> ${safe(d.reviews ?? d.reviewCount)}<br/>
                <b>Consultation Fee:</b> ₹${safe(d.fee ?? d.consultationFee)}<br/>
                <b>Phone:</b> ${safe(d.phone || d.phoneNumber)}<br/>
                <b>Email:</b> ${safe(d.email)}
              </div>
            </div>
            <div style="font-size:45px">⚕</div>
          </header>

          <div class="details">
            <div class="line"><b>Patient:</b> ${safe(booking.patientName)}</div>
            <div class="line"><b>Date:</b> ${safe(formatDate(booking.date))}</div>
            <div class="line"><b>Phone:</b> ${safe(booking.phone)}</div>
            <div class="line"><b>Email:</b> ${safe(booking.email)}</div>
          </div>

          <h3>DIAGNOSIS</h3>
          <p>${safe(p.diagnosis || "Not specified")}</p>

          <h3>PRESCRIBED MEDICINES</h3>
          ${medicines || "<p>No medicines prescribed.</p>"}

          <h3>DOCTOR'S INSTRUCTIONS</h3>
          <p>${safe(p.instructions || "Not specified")}</p>

          <h3>RECOMMENDED TESTS</h3>
          <p>${safe(tests)}</p>

          <h3>FOLLOW-UP</h3>
          <p>${safe(p.followUp || "Not specified")}</p>

          <div class="signature">
            ______________________<br/>
            Doctor's Signature<br/>
            <b>${safe(p.doctorName || d.name || booking.doctorName)}</b>
          </div>

          <footer>
            <b>CARESYNC CLINIC</b>
            <span>Healthcare & Wellness</span>
          </footer>

        </div>

        <script>
          window.onload = () => window.print();
        <\/script>
      </body>
      </html>
    `);

    win.document.close();
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] pt-28 pb-20 px-5">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-[#102D22]">
          My Appointments
        </h1>
        <p className="text-gray-500 mt-2 mb-8">
          View your appointments and doctor's prescriptions.
        </p>

        {appointments.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl text-center">
            <CalendarDays className="mx-auto text-[#087F6C]" size={35}/>
            <p className="mt-3 text-gray-500">No appointments found.</p>
          </div>
        ) : (
          <div className="space-y-5">
            {appointments.map(booking => (
              <div key={booking.id} className="bg-white p-6 rounded-2xl shadow-sm">

                <div className="flex flex-wrap justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-[#EAF5EF] rounded-xl flex items-center justify-center">
                      <Stethoscope className="text-[#087F6C}"/>
                    </div>

                    <div>
                      <h2 className="font-bold text-[#102D22]">
                        {booking.doctorName}
                      </h2>
                      <p className="text-sm text-[#087F6C]">
                        {booking.specialty || booking.category}
                      </p>
                      <div className="flex gap-4 mt-3 text-sm text-gray-500">
                        <span><CalendarDays size={14} className="inline mr-1"/>{formatDate(booking.date)}</span>
                        <span><Clock size={14} className="inline mr-1"/>{booking.time}</span>
                      </div>
                    </div>
                  </div>

                  <span className="h-fit px-4 py-2 rounded-full bg-[#EAF5EF] text-[#087F6C] text-xs font-bold">
                    {booking.status}
                  </span>
                </div>

                <div className="border-t mt-5 pt-5 flex flex-wrap justify-between gap-3">
                  <p className="text-sm text-gray-500">
                    Patient: {booking.patientName}
                  </p>

                  {booking.prescription ? (
                    <button
                      onClick={() => setSelectedBooking(booking)}
                      className="bg-[#102D22] text-white px-5 py-3 rounded-xl flex gap-2 items-center"
                    >
                      <Eye size={17}/> View Prescription
                    </button>
                  ) : (
                    <p className="text-sm text-gray-400 flex items-center gap-2">
                      <FileText size={16}/> Prescription not available
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PRESCRIPTION MODAL */}
      {selectedBooking?.prescription && (() => {
        const d = getDoctor(selectedBooking);
        const p = selectedBooking.prescription;

        return (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl">

              <div className="bg-[#102D22] p-6 flex justify-between">
                <h2 className="text-2xl text-white font-bold">
                  Doctor's Prescription
                </h2>
                <button onClick={() => setSelectedBooking(null)}>
                  <X className="text-white"/>
                </button>
              </div>

              <div className="p-6 space-y-5">

                <PrescriptionSection title="Doctor Information">
                  <p><b>Name:</b> {d.name || selectedBooking.doctorName}</p>
                  <p><b>Specialization:</b> {d.specialty || selectedBooking.specialty}</p>
                  <p><b>Qualification:</b> {d.qualification || d.education || d.degree || "Not provided"}</p>
                  <p><b>Experience:</b> {d.experience || d.yearsExperience || "Not provided"}</p>
                  <p><b>Registration:</b> {d.registrationNo || d.registrationNumber || "Not provided"}</p>
                  <p><b>Rating:</b> {d.rating || "Not provided"}</p>
                  <p><b>Reviews:</b> {d.reviews ?? d.reviewCount ?? "Not provided"}</p>
                  <p><b>Consultation Fee:</b> ₹{d.fee ?? d.consultationFee ?? selectedBooking.fee ?? "-"}</p>
                  <p><b>Phone:</b> {d.phone || d.phoneNumber || "Not provided"}</p>
                  <p><b>Email:</b> {d.email || "Not provided"}</p>
                </PrescriptionSection>

                <PrescriptionSection title="Patient Information">
                  <p>Name: {selectedBooking.patientName}</p>
                  <p>Phone: {selectedBooking.phone || "-"}</p>
                  <p>Email: {selectedBooking.email || "-"}</p>
                  <p>Date: {formatDate(selectedBooking.date)}</p>
                </PrescriptionSection>

                <PrescriptionSection title="Diagnosis">
                  {p.diagnosis}
                </PrescriptionSection>

                <PrescriptionSection title="Prescribed Medicines">
                  {(p.medicines || []).map((medicine, i) => {
                    const m = typeof medicine === "string"
                      ? { name: medicine } : medicine;

                    return (
                      <div key={i} className="mb-3 border-b pb-3">
                        <b>{i + 1}. {m.name}</b>
                        <p>Dosage: {m.dosage || "-"}</p>
                        <p>Duration: {m.duration || "-"}</p>
                        <p>{m.instructions}</p>
                      </div>
                    );
                  })}
                </PrescriptionSection>

                <PrescriptionSection title="Doctor's Instructions">
                  {p.instructions}
                </PrescriptionSection>

                <PrescriptionSection title="Recommended Tests">
                  {Array.isArray(p.tests) ? p.tests.join(", ") : p.tests}
                </PrescriptionSection>

                <PrescriptionSection title="Follow-up">
                  {p.followUp}
                </PrescriptionSection>

                <button
                  onClick={() => downloadPrescription(selectedBooking)}
                  className="w-full bg-[#087F6C] text-white py-4 rounded-xl font-bold flex justify-center gap-2"
                >
                  <Download size={19}/> Download Prescription
                </button>

                <button
                  onClick={() => setSelectedBooking(null)}
                  className="w-full bg-gray-100 py-3 rounded-xl font-semibold"
                >
                  Close
                </button>

              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

function PrescriptionSection({ title, children }) {
  return (
    <div>
      <h3 className="font-bold text-[#087F6C] mb-2">{title}</h3>
      <div className="bg-[#F5F6F8] p-4 rounded-xl text-sm text-gray-700 whitespace-pre-line">
        {children || "Not specified"}
      </div>
    </div>
  );
}