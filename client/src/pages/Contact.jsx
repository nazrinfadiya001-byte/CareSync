import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  HeartPulse,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    } else if (form.name.trim().length < 3) {
      newErrors.name = "Name must contain at least 3 characters";
    } else if (!/^[a-zA-Z\s.]+$/.test(form.name.trim())) {
      newErrors.name = "Name can contain only letters";
    }

    // Email validation
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    // Phone validation (optional)
    if (form.phone.trim() && !/^[6-9]\d{9}$/.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    // Subject validation
    if (!form.subject) {
      newErrors.subject = "Please select a subject";
    }

    // Message validation
    if (!form.message.trim()) {
      newErrors.message = "Message is required";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setSubmitted(true);
      setForm(initialForm);
      setErrors({});
    }
  };

  const inputClass = (field) =>
    `w-full rounded-xl border px-4 py-3 outline-none transition ${
      errors[field]
        ? "border-red-400 focus:border-red-500"
        : "border-gray-200 focus:border-[#087F6C]"
    }`;

  return (
    <main className="bg-[#F5F7F5] text-[#102719]">

      {/* HERO SECTION */}
      <section className="bg-[#EAF5EF] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#087F6C]">
            <MessageCircle size={16} />
            GET IN TOUCH
          </span>

          <h1 className="mt-6 text-4xl font-bold md:text-5xl">
            We're Here to <span className="text-[#087F6C]">Help You</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-gray-600">
            Have questions about our services or need assistance with your
            appointment? Our team is always ready to help you.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">

          {/* LEFT SIDE */}
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-[#087F6C]">
              Contact Information
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Let's Start a <br />
              <span className="text-[#087F6C]">Conversation</span>
            </h2>

            <p className="mt-5 max-w-md leading-7 text-gray-600">
              We're committed to making your healthcare experience simple,
              comfortable, and convenient. Reach out to us anytime.
            </p>

            <div className="mt-9 space-y-5">

              {[
                {
                  icon: MapPin,
                  title: "Our Location",
                  detail: "Kozhikode, Kerala, India",
                },
                {
                  icon: Phone,
                  title: "Phone Number",
                  detail: "+91 98765 43210",
                },
                {
                  icon: Mail,
                  title: "Email Address",
                  detail: "support@caresync.com",
                },
                {
                  icon: Clock,
                  title: "Working Hours",
                  detail: "Monday - Saturday, 9 AM - 6 PM",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-center gap-5 rounded-2xl bg-white p-5 shadow-sm"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#087F6C]">
                      <Icon size={25} />
                    </div>

                    <div>
                      <h3 className="font-bold">{item.title}</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="rounded-3xl bg-white p-6 shadow-sm md:p-10">
            <div className="mb-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#087F6C]">
                <HeartPulse size={26} />
              </div>

              <h2 className="text-2xl font-bold">Send Us a Message</h2>

              <p className="mt-2 text-sm text-gray-500">
                Fill in the details below and we'll get back to you.
              </p>
            </div>

            {submitted && (
              <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
                <CheckCircle2 size={20} />
                Thank you! Your message has been submitted successfully.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">

              {/* NAME */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Full Name <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass("name")}
                />

                {errors.name && (
                  <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                )}
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email Address <span className="text-red-500">*</span>
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className={inputClass("email")}
                />

                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                )}
              </div>

              {/* PHONE */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter 10-digit phone number"
                  maxLength={10}
                  className={inputClass("phone")}
                />

                {errors.phone && (
                  <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
                )}
              </div>

              {/* SUBJECT */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Subject <span className="text-red-500">*</span>
                </label>

                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className={`${inputClass("subject")} bg-white`}
                >
                  <option value="">Select a subject</option>
                  <option value="Appointment">Appointment</option>
                  <option value="Doctor Inquiry">Doctor Inquiry</option>
                  <option value="Payment">Payment</option>
                  <option value="General Support">General Support</option>
                </select>

                {errors.subject && (
                  <p className="mt-1 text-xs text-red-500">{errors.subject}</p>
                )}
              </div>

              {/* MESSAGE */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Your Message <span className="text-red-500">*</span>
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Write your message here..."
                  className={`${inputClass("message")} resize-none`}
                />

                {errors.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.message}</p>
                )}
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#087F6C] px-6 py-4 font-semibold text-white transition hover:bg-[#065F52]"
              >
                Send Message
                <Send size={18} />
              </button>

              <p className="text-center text-xs text-gray-400">
                We usually respond within 24 hours.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-5 pb-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-3xl bg-[#102719] px-8 py-10 text-center text-white md:flex-row md:px-14 md:text-left">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">
              Need a Doctor?
            </h2>
            <p className="mt-2 text-sm text-gray-300">
              Book your appointment with trusted healthcare professionals.
            </p>
          </div>

          <a
            href="/doctors"
            className="rounded-xl bg-[#C6F367] px-7 py-3 font-bold text-[#102719] transition hover:bg-white"
          >
            Find a Doctor
          </a>
        </div>
      </section>
    </main>
  );
}