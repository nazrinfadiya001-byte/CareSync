
import { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  ArrowRight,
  Clock,
  Send,
  MessageCircle,
  HeartPulse,
  CheckCircle2,
  ShieldCheck,
  Headphones,
  CalendarDays,
  AlertCircle,
} from "lucide-react";

export default function Contact() {
  const initialData = {
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  };

  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // ================= VALIDATION =================

  const validateField = (name, value) => {
    const val = value.trim();

    switch (name) {
      case "name":
        if (!val) return "Please enter your name.";
        if (val.length < 3)
          return "Name must contain at least 3 characters.";
        if (!/^[a-zA-Z\s.'-]+$/.test(val))
          return "Name should contain only letters.";
        return "";

      case "phone":
        if (!val) return "";
        if (!/^[6-9]\d{9}$/.test(val))
          return "Enter a valid 10-digit mobile number.";
        return "";

      case "email":
        if (!val) return "Please enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(val))
          return "Please enter a valid email address.";
        return "";

      case "subject":
        if (!val) return "Please enter a subject.";
        if (val.length < 3)
          return "Subject must contain at least 3 characters.";
        return "";

      case "message":
        if (!val) return "Please enter your message.";
        if (val.length < 10)
          return "Message must contain at least 10 characters.";
        return "";

      default:
        return "";
    }
  };

  // ================= HANDLE CHANGE =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    let updatedValue = value;

    if (name === "phone") {
      updatedValue = value.replace(/\D/g, "").slice(0, 10);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, updatedValue),
      }));
    }

    setSubmitted(false);
  };

  // ================= HANDLE BLUR =================

  const handleBlur = (e) => {
    const { name, value } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  // ================= HANDLE SUBMIT =================

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    Object.keys(formData).forEach((field) => {
      const error = validateField(field, formData[field]);

      if (error) {
        newErrors[field] = error;
      }
    });

    setTouched({
      name: true,
      phone: true,
      email: true,
      subject: true,
      message: true,
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
    setFormData(initialData);
    setErrors({});
    setTouched({});
  };

  // ================= STYLES =================

  const inputClass = (field) =>
    `w-full rounded-xl border ${
      errors[field]
        ? "border-red-400 bg-red-50/40"
        : "border-[#E4EBE6] bg-[#FAFCFA]"
    } px-4 py-3.5 text-sm text-[#102D22] outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#087F6C] focus:bg-white focus:ring-4 focus:ring-[#087F6C]/10`;

  const labelClass =
    "mb-2.5 block text-sm font-semibold text-[#183B30]";

  const errorClass =
    "mt-2 flex items-center gap-1.5 text-xs font-medium text-red-500";

  const showError = (field) => touched[field] && errors[field];

  const contactCards = [
    {
      icon: MapPin,
      title: "Our Location",
      detail: "CareSync Healthcare Centre",
      subDetail: "Add your clinic address here",
    },
    {
      icon: Mail,
      title: "Email Address",
      detail: "support@caresync.com",
      subDetail: "We're happy to assist you",
    },
    {
      icon: Phone,
      title: "Phone Number",
      detail: "98765 43210",
      subDetail: "Monday – Saturday, 9 AM – 6 PM",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#F5F8F6]">

      {/* ================= HERO SECTION ================= */}

      <section className="relative flex min-h-[390px] items-center overflow-hidden bg-[#103D34]">

        {/* Background Image */}

        <img
          src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=2000&q=90"
          alt="Healthcare professionals"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Dark Green Shade */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#103D34]/95 via-[#103D34]/85 to-[#103D34]/60" />

        <div className="absolute inset-0 bg-[#082D26]/20" />

        {/* Decorative Circles */}

        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[45px] border-white/5" />

        <div className="absolute -bottom-48 right-1/3 h-96 w-96 rounded-full border-[55px] border-[#C6F367]/10" />

        {/* Hero Content */}

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 sm:px-10">

          <div className="max-w-2xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C6F367]/30 bg-[#C6F367]/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#C6F367]">
              <MessageCircle size={15} />
              Get In Touch
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
              We're Here
              <br />
              <span className="text-[#C6F367]">
                To Help You.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-white/80 sm:text-base">
              Have a question about appointments, doctors or healthcare
              services? Our team is ready to help you find the right care.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <a
                href="#contact-form"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C6F367] px-7 py-4 text-sm font-bold text-[#102D22] transition hover:-translate-y-1 hover:bg-[#D6FF88]"
              >
                Contact Us
                <ArrowRight size={17} />
              </a>

              <a
                href="#contact-information"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Details
              </a>

            </div>

          </div>
        </div>
      </section>

      {/* ================= BREADCRUMB ================= */}

      <div className="mx-auto max-w-7xl px-6 pt-7 sm:px-10">
        <p className="text-sm text-gray-400">
          Home <span className="mx-2">/</span>
          <span className="font-semibold text-[#087F6C]">
            Contact Us
          </span>
        </p>
      </div>

      {/* ================= CONTACT INFORMATION ================= */}

      <section
        id="contact-information"
        className="mx-auto max-w-7xl px-6 py-12 sm:px-10"
      >

        <div className="mb-9 text-center">

          <span className="text-xs font-bold uppercase tracking-[3px] text-[#087F6C]">
            Contact Information
          </span>

          <h2 className="mt-3 text-3xl font-bold text-[#102D22] sm:text-4xl">
            Let's Stay{" "}
            <span className="text-[#087F6C]">
              Connected
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-500">
            Reach out to us through any of the following channels.
            We're always happy to hear from you.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

          {contactCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <div
                key={index}
                className="group rounded-[24px] border border-[#E6ECE7] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF5EF] text-[#087F6C] transition group-hover:bg-[#C6F367]">
                  <Icon size={24} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#102D22]">
                  {card.title}
                </h3>

                <p className="mt-3 text-sm font-semibold text-[#087F6C]">
                  {card.detail}
                </p>

                <p className="mt-2 text-sm text-gray-400">
                  {card.subDetail}
                </p>

              </div>
            );
          })}

        </div>
      </section>

      {/* ================= CONTACT FORM ================= */}

      <section
        id="contact-form"
        className="mx-auto max-w-7xl px-6 pb-16 pt-5 sm:px-10"
      >

        <div className="grid grid-cols-1 overflow-hidden rounded-[30px] border border-[#E7EDE8] bg-white shadow-[0_15px_60px_rgba(16,45,34,0.06)] lg:grid-cols-2">

          {/* LEFT SIDE - FORM */}

          <div className="p-7 sm:p-10 lg:p-12">

            <span className="inline-flex rounded-full bg-[#F0F8E7] px-4 py-2 text-xs font-bold text-[#087F6C]">
              CONTACT US
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#102D22] sm:text-4xl">
              Have Any{" "}
              <span className="font-serif italic text-[#087F6C]">
                Questions?
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-500">
              We're here to help with appointments, consultations,
              platform support and general enquiries. Send us a message
              and our team will get back to you.
            </p>

            {/* SUCCESS MESSAGE */}

            {submitted && (
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-700">
                <CheckCircle2 size={21} />
                Your message has been submitted successfully!
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8 space-y-5"
            >

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* NAME */}

                <div>
                  <label className={labelClass}>
                    Your Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter your name"
                    className={inputClass("name")}
                  />

                  {showError("name") && (
                    <p className={errorClass}>
                      <AlertCircle size={14} />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* PHONE NUMBER - WITHOUT +91 */}

                <div>
                  <label className={labelClass}>
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter your phone number"
                    maxLength={10}
                    inputMode="numeric"
                    className={inputClass("phone")}
                  />

                  {showError("phone") && (
                    <p className={errorClass}>
                      <AlertCircle size={14} />
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* EMAIL */}

                <div>
                  <label className={labelClass}>
                    Your Email *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter your email"
                    className={inputClass("email")}
                  />

                  {showError("email") && (
                    <p className={errorClass}>
                      <AlertCircle size={14} />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* SUBJECT */}

                <div>
                  <label className={labelClass}>
                    Subject *
                  </label>

                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter subject"
                    className={inputClass("subject")}
                  />

                  {showError("subject") && (
                    <p className={errorClass}>
                      <AlertCircle size={14} />
                      {errors.subject}
                    </p>
                  )}
                </div>

              </div>

              {/* MESSAGE */}

              <div>
                <label className={labelClass}>
                  Your Message *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Write your message here..."
                  rows="5"
                  className={`${inputClass("message")} resize-none`}
                />

                {showError("message") && (
                  <p className={errorClass}>
                    <AlertCircle size={14} />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#087F6C] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#087F6C]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#065F50]"
              >
                Send Message

                <Send
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </button>

            </form>
          </div>

          {/* RIGHT SIDE - IMAGE */}

          <div className="relative min-h-[450px] overflow-hidden lg:min-h-full">

            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=90"
              alt="Professional team working together"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#103D34]/95 via-[#103D34]/20 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C6F367] text-[#102D22]">
                <HeartPulse size={27} />
              </div>

              <h3 className="max-w-md text-3xl font-bold leading-tight text-white sm:text-4xl">
                Better Care Starts With A Conversation.
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/75">
                Your health journey matters to us. Let's make your
                healthcare experience simple and convenient.
              </p>

              <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-[#C6F367]">
                <ShieldCheck size={19} />
                We're Here For Your Health
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ================= SUPPORT SECTION ================= */}

      <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-10">

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

          {[
            {
              icon: Headphones,
              title: "Patient Support",
              text: "We're here to assist you",
            },
            {
              icon: CalendarDays,
              title: "Easy Appointments",
              text: "Book your consultation easily",
            },
            {
              icon: Clock,
              title: "Quick Assistance",
              text: "Get help with your enquiries",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="flex items-center gap-4 rounded-2xl border border-[#E5ECE6] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#087F6C]">
                  <Icon size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-[#102D22]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    {item.text}
                  </p>
                </div>

              </div>
            );
          })}

        </div>
      </section>

    </div>
  );
}
