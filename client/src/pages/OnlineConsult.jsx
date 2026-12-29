
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  HeartPulse,
  Stethoscope,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

// Treatment images
import homeopathyIcon from "../assets/HOMEOPATHY.svg";
import dentalIcon from "../assets/Dental .svg";
import counsellingIcon from "../assets/counselling.svg";
import ayurvedaIcon from "../assets/Ayurveda.svg";
import allopathyImage from "../assets/allopathy.jpg";
import physiotherapyIcon from "../assets/physiotherapy.svg";
import naturopathyImage from "../assets/NATUROPATHY.webp";
import nutritionistIcon from "../assets/NUTRITIONIST.svg";
import siddhaIcon from "../assets/siddha.svg";
import unaniIcon from "../assets/unani.svg";

// Treatment categories
const treatments = [
  { name: "Homeopathy", image: homeopathyIcon },
  { name: "Dental", image: dentalIcon },
  { name: "Ayurveda", image: ayurvedaIcon },
  { name: "Counselling Psychology", image: counsellingIcon },
  { name: "Allopathy", image: allopathyImage },
  { name: "Physiotherapy", image: physiotherapyIcon },
  { name: "Naturopathy", image: naturopathyImage },
  { name: "Nutritionist", image: nutritionistIcon },
  { name: "Siddha", image: siddhaIcon },
  { name: "Unani", image: unaniIcon },
];

// Promotional banners
const offers = [
  {
    tag: "SPECIAL OFFER",
    title: "Free Health",
    secondTitle: "Checkup",
    description: "On Booking Above ₹999",
    button: "Book Appointment",
    icon: HeartPulse,
    theme: "from-[#07594D] to-[#063B33]",
  },
  {
    tag: "EXPERT CARE",
    title: "Specialist",
    secondTitle: "Consultation",
    description: "Save Up to 30%",
    button: "Explore Doctors",
    icon: Stethoscope,
    theme: "from-[#087F6C] to-[#06483E]",
  },
];

export default function OnlineConsult() {
  const [selectedTreatment, setSelectedTreatment] = useState("");
  const [activeOffer, setActiveOffer] = useState(0);

  const nextOffer = () => {
    setActiveOffer((prev) => (prev + 1) % offers.length);
  };

  const previousOffer = () => {
    setActiveOffer(
      (prev) => (prev - 1 + offers.length) % offers.length
    );
  };

  const offer = offers[activeOffer];
  const OfferIcon = offer.icon;

  return (
    <main className="min-h-screen bg-[#F5F6F8] pb-16">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-5 pt-7 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="transition hover:text-[#087F6C]">
            Home
          </Link>

          <span>/</span>

          <span className="font-semibold text-[#102719]">
            Online Consult
          </span>
        </div>
      </div>

      {/* Heading */}
      <section className="mx-auto max-w-7xl px-5 pb-8 pt-10 lg:px-8">
        <div className="mb-9 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EAF5EF] px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#087F6C]">
            <HeartPulse size={15} />
            Your Health, Our Priority
          </span>

          <h1 className="text-3xl font-bold tracking-tight text-[#102719] sm:text-4xl lg:text-5xl">
            Pick Your Required{" "}
            <span className="text-[#087F6C]">Treatment</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            Find the right healthcare service for your needs.
            Connect with experienced professionals and get the care
            you deserve.
          </p>
        </div>

        {/* Treatment Cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {treatments.map((treatment) => {
            const isSelected =
              selectedTreatment === treatment.name;

            return (
              <button
                key={treatment.name}
                type="button"
                onClick={() =>
                  setSelectedTreatment(treatment.name)
                }
                className={`group flex min-h-[155px] flex-col items-center justify-center rounded-2xl border p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  isSelected
                    ? "border-[#087F6C] bg-[#EAF5EF] shadow-md"
                    : "border-[#E4E9E5] bg-white hover:border-[#087F6C]"
                }`}
              >
                <div
                  className={`mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl transition ${
                    isSelected
                      ? "bg-white"
                      : "bg-[#EAF5EF] group-hover:bg-[#E0F1E8]"
                  }`}
                >
                  <img
                    src={treatment.image}
                    alt={treatment.name}
                    className="h-14 w-14 object-contain"
                  />
                </div>

                <h3
                  className={`text-sm font-semibold leading-5 ${
                    isSelected
                      ? "text-[#087F6C]"
                      : "text-[#102719]"
                  }`}
                >
                  {treatment.name}
                </h3>

                {isSelected && (
                  <CheckCircle2
                    size={17}
                    className="mt-2 text-[#087F6C]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Treatment */}
        {selectedTreatment && (
          <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#C6F367] bg-[#EAF5EF] p-5 sm:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C6F367]">
                <CheckCircle2
                  size={22}
                  className="text-[#102719]"
                />
              </div>

              <div>
                <p className="text-xs font-medium text-gray-500">
                  Selected Treatment
                </p>

                <h3 className="font-bold text-[#102719]">
                  {selectedTreatment}
                </h3>
              </div>
            </div>

            <Link
              to={`/doctors?specialty=${encodeURIComponent(
                selectedTreatment
              )}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#087F6C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#065F52]"
            >
              Find Doctors
              <ArrowRight size={17} />
            </Link>
          </div>
        )}
      </section>

      {/* Desktop Promotional Banners */}
      <section className="mx-auto hidden max-w-7xl grid-cols-2 gap-5 px-5 pt-5 md:grid lg:px-8">
        {offers.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${item.theme} p-8 text-white`}
            >
              <div className="absolute -right-8 -top-10 h-48 w-48 rounded-full border-[25px] border-white/10" />

              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <span className="inline-block rounded-full bg-[#C6F367] px-3 py-1 text-[10px] font-bold tracking-[2px] text-[#102719]">
                    {item.tag}
                  </span>

                  <h2 className="mt-5 text-3xl font-bold">
                    {item.title}
                    <br />
                    {item.secondTitle}
                  </h2>

                  <p className="mt-3 text-sm text-white/75">
                    {item.description}
                  </p>

                  <Link
                    to={
                      item.title === "Specialist"
                        ? "/doctors"
                        : "/appointment"
                    }
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C6F367] px-5 py-3 text-sm font-bold text-[#102719] transition hover:bg-white"
                  >
                    {item.button}
                    <ArrowRight size={17} />
                  </Link>
                </div>

                <div className="mr-5 flex h-28 w-28 items-center justify-center rounded-full bg-white/10">
                  <Icon
                    size={65}
                    strokeWidth={1.3}
                    className="text-[#C6F367]"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Mobile Promotional Slider */}
      <section className="mx-auto max-w-7xl px-5 pt-5 md:hidden">
        <div
          className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${offer.theme} p-7 text-white`}
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[20px] border-white/10" />

          <div className="relative z-10 flex items-center justify-between">
            <div>
              <span className="rounded-full bg-[#C6F367] px-3 py-1 text-[10px] font-bold tracking-widest text-[#102719]">
                {offer.tag}
              </span>

              <h2 className="mt-5 text-3xl font-bold">
                {offer.title}
                <br />
                {offer.secondTitle}
              </h2>

              <p className="mt-3 text-sm text-white/75">
                {offer.description}
              </p>

              <Link
                to={
                  offer.title === "Specialist"
                    ? "/doctors"
                    : "/appointment"
                }
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#C6F367] px-5 py-3 text-sm font-bold text-[#102719]"
              >
                {offer.button}
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="ml-2 flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white/10">
              <OfferIcon
                size={48}
                strokeWidth={1.4}
                className="text-[#C6F367]"
              />
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="mt-5 flex items-center justify-between">
          <div className="flex gap-2">
            {offers.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveOffer(index)}
                aria-label={`Show offer ${index + 1}`}
                className={`h-2 rounded-full transition-all ${
                  activeOffer === index
                    ? "w-7 bg-[#087F6C]"
                    : "w-2 bg-gray-300"
                }`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={previousOffer}
              aria-label="Previous offer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-[#102719] transition hover:bg-[#EAF5EF]"
            >
              <ChevronLeft size={19} />
            </button>

            <button
              type="button"
              onClick={nextOffer}
              aria-label="Next offer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-[#102719] transition hover:bg-[#EAF5EF]"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
