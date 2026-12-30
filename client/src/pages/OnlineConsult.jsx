import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

// Treatment images
import homeopathyIcon from "../assets/HOMEOPATHY.svg";
import dentalIcon from "../assets/Dental .svg";
import counsellingIcon from "../assets/counselling.svg";
import ayurvedaIcon from "../assets/Ayurveda.svg";
import allopathyIcon from "../assets/allopathy.jpg";
import physiotherapyIcon from "../assets/physiotherapy.svg";
import naturopathyIcon from "../assets/NATUROPATHY.webp";
import nutritionistIcon from "../assets/NUTRITIONIST.svg";
import siddhaIcon from "../assets/siddha.svg";
import unaniIcon from "../assets/unani.svg";

export default function OnlineConsult() {
  const navigate = useNavigate();

  const treatments = [
    {
      name: "Homeopathy",
      image: homeopathyIcon,
      description: "Natural and holistic treatment",
    },
    {
      name: "Dental",
      image: dentalIcon,
      description: "Complete dental healthcare",
    },
    {
      name: "Ayurveda",
      image: ayurvedaIcon,
      description: "Traditional natural healing",
    },
    {
      name: "Counselling Psychology",
      image: counsellingIcon,
      description: "Mental and emotional support",
    },
    {
      name: "Allopathy",
      image: allopathyIcon,
      description: "Modern medical treatment",
    },
    {
      name: "Physiotherapy",
      image: physiotherapyIcon,
      description: "Movement and rehabilitation care",
    },
    {
      name: "Naturopathy",
      image: naturopathyIcon,
      description: "Natural wellness treatment",
    },
    {
      name: "Nutritionist",
      image: nutritionistIcon,
      description: "Nutrition and diet consultation",
    },
    {
      name: "Siddha",
      image: siddhaIcon,
      description: "Traditional Siddha healthcare",
    },
    {
      name: "Unani",
      image: unaniIcon,
      description: "Traditional Unani treatment",
    },
    {
      name: "Mental Health",
      image: counsellingIcon,
      description: "Mental wellness and support",
    },
  ];

  const handleTreatmentSelect = (treatment) => {
    navigate(
      `/doctors?category=${encodeURIComponent(treatment)}`
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] pt-28 pb-20">

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 mb-10">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span
            onClick={() => navigate("/")}
            className="cursor-pointer hover:text-[#087F6C]"
          >
            Home
          </span>

          <span>/</span>

          <span className="text-[#087F6C] font-semibold">
            Online Consultation
          </span>
        </div>

        {/* Heading */}
        <div className="mt-8 text-center">
          <span className="inline-block bg-[#EAF5EF] text-[#087F6C] px-5 py-2 rounded-full text-sm font-semibold mb-5">
            Online Healthcare
          </span>

          <h1 className="text-3xl md:text-5xl font-bold text-[#102D22]">
            Choose Your Required Treatment
          </h1>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto leading-relaxed">
            Select your preferred treatment category to find the right
            healthcare professional for your needs.
          </p>
        </div>
      </div>

      {/* Treatment Cards */}
      <div className="max-w-7xl mx-auto px-5 md:px-10">

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">

          {treatments.map((treatment, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleTreatmentSelect(treatment.name)}
              className="relative text-left bg-white border border-gray-100 rounded-2xl p-5 md:p-7 shadow-sm hover:shadow-xl hover:border-[#087F6C] hover:-translate-y-1 transition-all duration-300 group"
            >

              {/* Selection Icon */}
              <div className="absolute top-4 right-4">
                <div className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-[#087F6C] group-hover:bg-[#087F6C] transition">
                  <CheckCircle2
                    size={16}
                    className="text-white opacity-0 group-hover:opacity-100"
                  />
                </div>
              </div>

              {/* Treatment Image */}
              <div className="w-16 h-16 md:w-20 md:h-20 bg-[#EAF5EF] rounded-2xl flex items-center justify-center mb-5 group-hover:bg-[#C6F367] transition duration-300">

                <img
                  src={treatment.image}
                  alt={treatment.name}
                  className="w-10 h-10 md:w-12 md:h-12 object-contain"
                />

              </div>

              {/* Treatment Name */}
              <h3 className="text-base md:text-lg font-bold text-[#102D22] group-hover:text-[#087F6C] transition">
                {treatment.name}
              </h3>

              {/* Description */}
              <p className="text-xs md:text-sm text-gray-500 mt-2 leading-relaxed">
                {treatment.description}
              </p>

              {/* Arrow */}
              <div className="mt-5 text-[#087F6C] text-sm font-semibold flex items-center gap-2">
                Select Treatment
                <span className="group-hover:translate-x-1 transition">
                  →
                </span>
              </div>

            </button>
          ))}

        </div>

      </div>

      {/* Bottom Information */}
      <div className="max-w-5xl mx-auto px-5 mt-14">

        <div className="bg-[#102D22] rounded-3xl p-7 md:p-10 text-center">

          <div className="w-14 h-14 rounded-2xl bg-[#C6F367] flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={28} className="text-[#102D22]" />
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Your Health Comes First
          </h2>

          <p className="text-white/65 mt-3 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Choose a treatment category to explore qualified doctors
            and find the right care for your health needs.
          </p>

        </div>

      </div>

    </div>
  );
}