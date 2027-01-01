import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  Phone,
  FileText,
  BriefcaseMedical,
  GraduationCap,
  Star,
  CalendarDays,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  ChevronDown,
  CreditCard,
  UserRound,
} from "lucide-react";

import { doctors as existingDoctors } from "../data";
import { readAdminList } from "../components/superadmin/adminData";

export default function DoctorDetails() {
  const { id } = useParams();

  const [activeTab, setActiveTab] = useState("reviews");
  const [openFaq, setOpenFaq] = useState(0);

  // Get doctors added through Super Admin
  const adminDoctors = readAdminList("doctors") || [];

  const approvedDoctors = adminDoctors.filter(
    (doctor) =>
      doctor.status === "Approved" ||
      doctor.status === "Active"
  );

  // Combine existing and admin doctors
  const allDoctors = [
    ...existingDoctors,
    ...approvedDoctors
      .filter(
        (doctor) =>
          !existingDoctors.some(
            (existing) =>
              String(existing.id) === String(doctor.id)
          )
      )
      .map((doctor) => ({
        ...doctor,
        image: doctor.profileImage || doctor.image,
        fee: doctor.consultationFee ?? doctor.fee ?? 0,
        experience: doctor.experience || 0,
        specialty: doctor.specialty || doctor.category,
        rating: doctor.rating || 5,
        reviews: doctor.reviews || 0,
      })),
  ];

  const doctor = allDoctors.find(
    (item) => String(item.id) === String(id)
  );

  if (!doctor) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F5F6F8] px-5 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF5EF] text-[#087F6C]">
          <UserRound size={38} />
        </div>

        <h2 className="mt-5 text-2xl font-bold text-[#102D22]">
          Doctor Not Found
        </h2>

        <p className="mt-2 text-gray-500">
          The doctor profile you are looking for is unavailable.
        </p>

        <Link
          to="/doctors"
          className="mt-6 rounded-full bg-[#087F6C] px-6 py-3 font-semibold text-white hover:bg-[#102D22]"
        >
          Back to Doctors
        </Link>
      </div>
    );
  }

  const doctorName = doctor.name || "Doctor";
  const specialty = doctor.specialty || doctor.category || "Healthcare Specialist";
  const phone = doctor.phone || "";
  const fee = doctor.fee ?? doctor.consultationFee ?? 0;
  const experience = doctor.experience || 0;
  const rating = doctor.rating || 5;
  const reviews = doctor.reviews || 0;

  const qualification =
    doctor.qualification ||
    "Medical Degree and Professional Training";

  const registration =
    doctor.registerNumber ||
    doctor.registrationNumber ||
    "Not provided";

  const description =
    doctor.about ||
    `${doctorName} is a dedicated ${specialty} specialist committed to providing quality healthcare and personalized treatment to every patient.`;

  const tabs = [
    { id: "reviews", label: "Reviews & Ratings" },
    { id: "corner", label: "Doctors Corner" },
    { id: "faq", label: "FAQ" },
  ];

  const faqs = [
    {
      question: "How can I book an appointment?",
      answer:
        "Click the Book Now button on this profile, select your preferred appointment date and time, and complete the booking process.",
    },
    {
      question: "What is the consultation fee?",
      answer: `The consultation fee for ${doctorName} is ₹${fee} per visit.`,
    },
    {
      question: "Can I contact the doctor?",
      answer: phone
        ? `You can contact the doctor using the phone number ${phone}.`
        : "Contact information is currently unavailable for this doctor.",
    },
    {
      question: "Can I book an online consultation?",
      answer:
        "You can check the available consultation options while booking your appointment.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F6F8]">

      {/* Main Profile */}
      <section className="mx-auto max-w-6xl px-5 pb-14 pt-8">

        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center gap-2 text-xs text-gray-500">
          <Link to="/" className="hover:text-[#087F6C]">
            Home
          </Link>

          <span>/</span>

          <Link to="/doctors" className="hover:text-[#087F6C]">
            Doctors
          </Link>

          <span>/</span>

          <span className="font-semibold text-[#087F6C]">
            {doctorName}
          </span>
        </div>

        {/* Profile Layout */}
        <div className="grid gap-6 md:grid-cols-[160px_1fr] md:gap-6 lg:grid-cols-[160px_1fr]">

          {/* Doctor Image */}
          <div>
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-1.5 shadow-sm">
              {doctor.image || doctor.profileImage ? (
                <img
                  src={doctor.image || doctor.profileImage}
                  alt={doctorName}
                  className="h-[200px] w-full rounded-xl object-cover object-top"
                />
              ) : (
                <div className="flex h-[200px] items-center justify-center rounded-xl bg-[#EAF5EF] text-[#087F6C]">
                  <UserRound size={65} />
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#EAF5EF] px-3 py-2 text-xs font-semibold text-[#087F6C]">
              <ShieldCheck size={15} />
              Verified Doctor
            </div>
          </div>

          {/* Doctor Information */}
          <div>

            {/* Name and Specialty */}
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-serif text-2xl font-bold text-[#102D22] md:text-3xl">
                {doctorName}
              </h1>

              <span className="rounded-full bg-[#EAF5EF] px-3 py-1 text-[10px] font-bold text-[#087F6C]">
                VERIFIED
              </span>
            </div>

            <p className="mt-1 text-sm font-medium text-[#087F6C]">
              {specialty}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-[#087F6C] px-3 py-1.5 text-[10px] font-bold uppercase text-white">
                {specialty}
              </span>

              <span className="rounded-full bg-[#102D22] px-3 py-1.5 text-[10px] font-bold uppercase text-white">
                Professional Healthcare
              </span>
            </div>

            {/* Doctor Details */}
            <div className="mt-5 space-y-2">

              <InfoRow
                icon={<FileText size={17} />}
                text={`Registration No: ${registration}`}
              />

              {/* Phone Number */}
              <InfoRow
                icon={<Phone size={17} />}
                text={
                  phone
                    ? `Phone Number: ${phone}`
                    : "Phone Number: Not provided"
                }
              />

              <InfoRow
                icon={<BriefcaseMedical size={17} />}
                text={`${experience} Experience`}
              />

              <InfoRow
                icon={<GraduationCap size={17} />}
                text={qualification}
              />

              <InfoRow
                icon={<Star size={17} />}
                text={`${rating} Rating • ${reviews} Reviews`}
              />

            </div>

            {/* Consultation Fee */}
            <div className="mt-4 flex items-center justify-between rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF5EF] text-[#087F6C]">
                  <CreditCard size={18} />
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Consultation Fee
                  </p>

                  <p className="text-base font-bold text-[#102D22]">
                    ₹{fee}
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-[#EAF5EF] px-3 py-1.5 text-[10px] font-semibold text-[#087F6C]">
                Per Visit
              </span>
            </div>

            {/* Book Now */}
            <Link
              to={`/appointment?doctorId=${doctor.id}`}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#087F6C] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#102D22]"
            >
              <CalendarDays size={16} />
              Book Now
              <ArrowRight size={16} />
            </Link>

            {/* Basic Information */}
            <div className="mt-5">
              <h3 className="text-sm font-bold text-[#102D22]">
                Basic Information
              </h3>

              <p className="mt-2 max-w-3xl text-sm leading-7 text-gray-500">
                {description}
              </p>

              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#EAF5EF] px-4 py-2 text-sm font-semibold text-[#087F6C] transition hover:bg-[#C6F367]"
                >
                  <Phone size={15} />
                  Call Doctor
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-gray-200 pb-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-5 py-3 text-sm font-medium transition ${
                activeTab === tab.id
                  ? "bg-[#087F6C] text-white shadow-md"
                  : "border border-gray-200 bg-white text-[#102D22] hover:bg-[#EAF5EF]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}

        {/* Reviews */}
        {activeTab === "reviews" && (
          <section className="mt-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-lg font-bold text-[#102D22]">
                  Reviews & Ratings
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Patient experiences and feedback
                </p>
              </div>

              <button
                onClick={() => {
                  alert(
                    "Patient review submission can be connected to your backend."
                  );
                }}
                className="rounded-full bg-[#102D22] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#087F6C]"
              >
                Rate Your Doctor
              </button>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white px-5 py-8 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F1F8E9] text-[#087F6C]">
                <Star size={23} />
              </div>

              <h3 className="mt-3 text-sm font-bold text-[#102D22]">
                {reviews} Patient Reviews
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                This doctor has a rating of {rating} out of 5.
              </p>
            </div>

            <div className="mt-4 rounded-xl border border-gray-200 bg-white p-5">
              <h3 className="text-sm font-bold text-[#102D22]">
                Share Your Experience
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                Patient review submission can be connected to your backend.
              </p>
            </div>
          </section>
        )}

        {/* Doctors Corner */}
        {activeTab === "corner" && (
          <section className="mt-6">
            <h2 className="font-serif text-lg font-bold text-[#102D22]">
              Doctors Corner
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Professional information about the doctor.
            </p>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <CornerCard
                icon={<GraduationCap size={20} />}
                title="Qualification"
                value={qualification}
              />

              <CornerCard
                icon={<BriefcaseMedical size={20} />}
                title="Experience"
                value={`${experience} Years`}
              />

              <CornerCard
                icon={<FileText size={20} />}
                title="Registration Number"
                value={registration}
              />

              <CornerCard
                icon={<Phone size={20} />}
                title="Phone Number"
                value={phone || "Not provided"}
              />
            </div>

            <div className="mt-4 rounded-xl border border-gray-200 bg-white p-5">
              <h3 className="text-sm font-bold text-[#102D22]">
                About the Doctor
              </h3>

              <p className="mt-2 text-sm leading-7 text-gray-500">
                {description}
              </p>
            </div>
          </section>
        )}

        {/* FAQ */}
        {activeTab === "faq" && (
          <section className="mt-6">
            <h2 className="font-serif text-lg font-bold text-[#102D22]">
              Frequently Asked Questions
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Find answers to common questions.
            </p>

            <div className="mt-5 space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white"
                >
                  <button
                    onClick={() =>
                      setOpenFaq(
                        openFaq === index ? -1 : index
                      )
                    }
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="text-sm font-semibold text-[#102D22]">
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#087F6C] transition ${
                        openFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openFaq === index && (
                    <div className="border-t border-gray-100 px-5 py-4">
                      <p className="text-sm leading-6 text-gray-500">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

      </section>
    </div>
  );
}


// Reusable Information Row
function InfoRow({ icon, text }) {
  return (
    <div className="flex min-h-[44px] items-center gap-3 rounded-full border border-gray-200 bg-white px-3 py-2 shadow-sm">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF5EF] text-[#087F6C]">
        {icon}
      </div>

      <span className="text-xs text-gray-600">
        {text}
      </span>
    </div>
  );
}


// Doctors Corner Card
function CornerCard({ icon, title, value }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF5EF] text-[#087F6C]">
        {icon}
      </div>

      <div>
        <p className="text-xs text-gray-400">
          {title}
        </p>

        <p className="mt-1 text-sm font-semibold text-[#102D22]">
          {value}
        </p>
      </div>
    </div>
  );
}