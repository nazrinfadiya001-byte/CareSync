import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Star,
  GraduationCap,
  BriefcaseMedical,
  Award,
  FileText,
  ShieldCheck,
  CreditCard,
  CalendarDays,
  ArrowRight,
  Stethoscope,
  ChevronDown,
  ChevronUp,
  UserRound,
} from "lucide-react";

import { doctors } from "../data";

export default function DoctorDetails() {
  const { id } = useParams();

  const doctor = doctors.find(
    (item) => String(item.id) === String(id)
  );

  const [activeTab, setActiveTab] = useState("reviews");
  const [openFaq, setOpenFaq] = useState(0);

  if (!doctor) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F5F6F8]">
        <Stethoscope size={50} className="mb-4 text-[#087F6C]" />

        <h2 className="text-2xl font-bold text-[#102719]">
          Doctor Not Found
        </h2>

        <Link
          to="/doctors"
          className="mt-5 rounded-full bg-[#087F6C] px-7 py-3 text-white"
        >
          Browse Doctors
        </Link>
      </div>
    );
  }

  const name = (doctor.name || "Doctor").replace(/^Dr\.\s*/i, "");
  const specialty = doctor.specialty || "General Physician";
  const fee = doctor.fee ?? 500;
  const rating = doctor.rating ?? 4.9;
  const reviews = doctor.reviews ?? 0;
  const experience = doctor.experience ?? "Experienced";
  const qualification =
    doctor.qualification ||
    doctor.qualifications ||
    "Medical Degree and Professional Training";

  const registrationNo =
    doctor.registrationNo || doctor.registration || "Not provided";

  const description =
    doctor.description ||
    `Dr. ${name} is a dedicated ${specialty} specialist committed to providing quality healthcare and personalized treatment to every patient.`;

  const tabs = [
    { id: "reviews", label: "Reviews & Ratings" },
    { id: "corner", label: "Doctors Corner" },
    { id: "faq", label: "FAQ" },
  ];

  const faqs = [
    {
      question: "How can I book an appointment?",
      answer:
        "Click Book Now, select your preferred date and time, and complete the appointment form.",
    },
    {
      question: "What is the consultation fee?",
      answer: `The consultation fee is ₹${fee} per visit.`,
    },
    {
      question: "How much experience does this doctor have?",
      answer: `Dr. ${name} has ${experience} of experience.`,
    },
    {
      question: "Can I cancel my appointment?",
      answer:
        "You can check your appointment details from the Appointments section of your CareSync account.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#102719]">

      {/* BREADCRUMB */}
      <div className="mx-auto max-w-7xl px-5 pt-8 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
          <Link to="/" className="hover:text-[#087F6C]">
            Home
          </Link>

          <span>/</span>

          <Link to="/doctors" className="hover:text-[#087F6C]">
            Doctors
          </Link>

          <span>/</span>

          <span className="font-semibold text-[#087F6C]">
            Dr. {name}
          </span>
        </div>
      </div>

      {/* DOCTOR PROFILE */}
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">

        <div className="grid items-start gap-8 md:grid-cols-[220px_1fr] lg:grid-cols-[220px_1fr]">

          {/* DOCTOR IMAGE */}
          <div>
            <div className="overflow-hidden rounded-3xl border border-[#E3E9E5] bg-white p-2 shadow-sm">
              {doctor.image ? (
                <img
                  src={doctor.image}
                  alt={`Dr. ${name}`}
                  className="h-[270px] w-full rounded-2xl object-cover object-top"
                />
              ) : (
                <div className="flex h-[270px] items-center justify-center rounded-2xl bg-[#EAF5EF]">
                  <UserRound
                    size={75}
                    className="text-[#087F6C]"
                  />
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#EAF5EF] px-3 py-3 text-xs font-bold text-[#087F6C]">
              <ShieldCheck size={16} />
              Verified Doctor
            </div>
          </div>

          {/* DOCTOR INFORMATION */}
          <div className="min-w-0">

            {/* NAME */}
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-['Syne'] text-2xl font-bold text-[#102719] md:text-3xl">
                Dr. {name}
              </h1>

              <span className="rounded-full bg-[#EAF5EF] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#087F6C]">
                Verified
              </span>
            </div>

            <p className="mt-2 text-sm font-medium text-[#087F6C]">
              {specialty}
            </p>

            {/* SPECIALTY TAGS */}
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-[#087F6C] px-4 py-2 text-[10px] font-bold uppercase text-white">
                {specialty}
              </span>

              <span className="rounded-full bg-[#102719] px-4 py-2 text-[10px] font-bold uppercase text-white">
                Professional Healthcare
              </span>
            </div>

            {/* INFORMATION ROWS */}
            <div className="mt-6 space-y-3">

              <InfoRow
                icon={<FileText size={18} />}
                text={`Registration No: ${registrationNo}`}
              />

              <InfoRow
                icon={<BriefcaseMedical size={18} />}
                text={`${experience} Experience`}
              />

              <InfoRow
                icon={<GraduationCap size={18} />}
                text={qualification}
              />

              <InfoRow
                icon={<Star size={18} />}
                text={`${rating} Rating  •  ${reviews} Reviews`}
              />

            </div>

            {/* CONSULTATION FEE */}
            <div className="mt-6 flex items-center justify-between rounded-2xl border border-[#E3E9E5] bg-white p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-[#EAF5EF] p-3 text-[#087F6C]">
                  <CreditCard size={21} />
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Consultation Fee
                  </p>

                  <h3 className="text-xl font-bold text-[#102719]">
                    ₹{fee}
                  </h3>
                </div>
              </div>

              <span className="rounded-full bg-[#F0F8E6] px-3 py-2 text-[10px] font-bold text-[#087F6C]">
                Per Visit
              </span>
            </div>

            {/* BOOK NOW */}
            <Link
              to={`/appointment?doctorId=${doctor.id}`}
              className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#087F6C] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#087F6C]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#065E50]"
            >
              <CalendarDays size={17} />
              Book Now
              <ArrowRight size={17} />
            </Link>

            {/* BASIC INFORMATION */}
            <div className="mt-7">
              <h3 className="text-sm font-bold text-[#102719]">
                Basic Information
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-500">
                {description}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* PROFILE TABS */}
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">

        <div className="flex flex-wrap gap-3 border-b border-[#E3E9E5] pb-5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-6 py-3 text-xs font-bold transition ${
                activeTab === tab.id
                  ? "bg-[#087F6C] text-white shadow-md"
                  : "border border-[#E3E9E5] bg-white text-[#102719] hover:border-[#087F6C] hover:text-[#087F6C]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* REVIEWS */}
        {activeTab === "reviews" && (
          <div className="mt-8">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-['Syne'] text-xl font-bold">
                  Reviews & Ratings
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Patient experiences and feedback
                </p>
              </div>

              <button
                onClick={() =>
                  document
                    .getElementById("review-info")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="rounded-full bg-[#102719] px-6 py-3 text-xs font-bold text-white hover:bg-[#087F6C]"
              >
                Rate Your Doctor
              </button>
            </div>

            <div className="flex min-h-[180px] flex-col items-center justify-center rounded-3xl border border-[#E3E9E5] bg-white p-8 text-center shadow-sm">
              <div className="mb-4 rounded-full bg-[#F0F8E6] p-4 text-[#087F6C]">
                <Star size={27} />
              </div>

              <h3 className="font-bold">
                {reviews > 0 ? `${reviews} Patient Reviews` : "No reviews yet"}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {reviews > 0
                  ? `This doctor has a rating of ${rating} out of 5.`
                  : `Be the first to share your experience with Dr. ${name}.`}
              </p>
            </div>

            <div
              id="review-info"
              className="mt-5 rounded-2xl border border-[#E3E9E5] bg-white p-6"
            >
              <h3 className="text-sm font-bold">
                Share Your Experience
              </h3>

              <p className="mt-2 text-xs leading-6 text-gray-500">
                Patient review submission can be connected to your backend.
              </p>
            </div>
          </div>
        )}

        {/* DOCTORS CORNER */}
        {activeTab === "corner" && (
          <div className="mt-8 rounded-3xl border border-[#E3E9E5] bg-white p-7 shadow-sm md:p-10">

            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-[#EAF5EF] p-3 text-[#087F6C]">
                <Stethoscope size={25} />
              </div>

              <div>
                <h2 className="font-['Syne'] text-xl font-bold">
                  Doctors Corner
                </h2>

                <p className="text-xs text-gray-500">
                  Professional profile and expertise
                </p>
              </div>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <CornerCard
                icon={<BriefcaseMedical size={20} />}
                title="Specialization"
                value={specialty}
              />

              <CornerCard
                icon={<Award size={20} />}
                title="Experience"
                value={String(experience)}
              />

              <CornerCard
                icon={<GraduationCap size={20} />}
                title="Qualification"
                value={qualification}
              />

              <CornerCard
                icon={<FileText size={20} />}
                title="Registration Number"
                value={String(registrationNo)}
              />
            </div>

            <div className="mt-7">
              <h3 className="text-sm font-bold">
                About the Doctor
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                {description}
              </p>
            </div>
          </div>
        )}

        {/* FAQ */}
        {activeTab === "faq" && (
          <div className="mt-8 rounded-3xl border border-[#E3E9E5] bg-white p-6 shadow-sm md:p-9">

            <h2 className="font-['Syne'] text-xl font-bold">
              Frequently Asked Questions
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Find answers to common questions.
            </p>

            <div className="mt-7 space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-[#E3E9E5]"
                >
                  <button
                    onClick={() =>
                      setOpenFaq(openFaq === index ? -1 : index)
                    }
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="text-sm font-semibold">
                      {faq.question}
                    </span>

                    {openFaq === index ? (
                      <ChevronUp
                        size={19}
                        className="shrink-0 text-[#087F6C]"
                      />
                    ) : (
                      <ChevronDown
                        size={19}
                        className="shrink-0 text-gray-400"
                      />
                    )}
                  </button>

                  {openFaq === index && (
                    <div className="border-t border-[#E3E9E5] px-5 py-4 text-sm leading-7 text-gray-500">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

/* INFORMATION ROW */
function InfoRow({ icon, text }) {
  return (
    <div className="flex items-center gap-3 rounded-full border border-[#E3E9E5] bg-white px-4 py-3 text-xs leading-5 text-[#31594C] shadow-sm">
      <span className="shrink-0 rounded-full bg-[#EAF5EF] p-2 text-[#087F6C]">
        {icon}
      </span>

      <span>{text}</span>
    </div>
  );
}

/* DOCTORS CORNER CARD */
function CornerCard({ icon, title, value }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl bg-[#F5F8F6] p-5">
      <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#087F6C]">
        {icon}
      </div>

      <div>
        <p className="text-xs text-gray-500">{title}</p>

        <p className="mt-1 text-sm font-semibold text-[#102719]">
          {value}
        </p>
      </div>
    </div>
  );
}