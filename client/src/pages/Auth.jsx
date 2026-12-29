import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HeartPulse,
  UserRound,
  Stethoscope,
  Mail,
  Lock,
  Phone,
  GraduationCap,
  Building2,
  BriefcaseMedical,
  ArrowRight,
  ShieldCheck,
  Eye,
  EyeOff,
} from "lucide-react";

export default function Auth() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    specialization: "",
    qualification: "",
    experience: "",
    hospital: "",
    password: "",
    confirmPassword: "",
  });

  const isRegister = activeTab === "register";
  const isDoctor = activeTab === "doctor";

  const updateField = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setMessage("");
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setMessage("");
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      specialization: "",
      qualification: "",
      experience: "",
      hospital: "",
      password: "",
      confirmPassword: "",
    });
  };

  const validateForm = () => {
    if (!formData.email.trim()) return "Please enter your email address.";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      return "Please enter a valid email address.";
    }

    if (!formData.password) return "Please enter your password.";

    if (formData.password.length < 6) {
      return "Password must contain at least 6 characters.";
    }

    if (activeTab === "login") return "";

    if (!formData.fullName.trim()) return "Please enter your full name.";

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      return "Enter a valid 10-digit mobile number.";
    }

    if (isDoctor) {
      if (!formData.specialization.trim()) {
        return "Please enter your specialization.";
      }

      if (!formData.qualification.trim()) {
        return "Please enter your qualification.";
      }

      if (
        formData.experience === "" ||
        Number(formData.experience) < 0
      ) {
        return "Please enter valid experience.";
      }

      if (!formData.hospital.trim()) {
        return "Please enter your hospital or clinic name.";
      }
    }

    if (formData.password !== formData.confirmPassword) {
      return "Passwords do not match.";
    }

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const error = validateForm();

    if (error) {
      setMessage(error);
      setMessageType("error");
      return;
    }

    setLoading(true);
    setMessage("");

    const endpoint =
      activeTab === "login"
        ? "http://localhost:5000/api/auth/login"
        : "http://localhost:5000/api/auth/register";

    const payload =
      activeTab === "login"
        ? {
            email: formData.email,
            password: formData.password,
          }
        : {
            name: formData.fullName,
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            password: formData.password,
            role: isDoctor ? "doctor" : "patient",
            ...(isDoctor && {
              specialization: formData.specialization,
              qualification: formData.qualification,
              experience: Number(formData.experience),
              hospital: formData.hospital,
            }),
          };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      if (activeTab === "login") {
        if (data.token) {
          localStorage.setItem("token", data.token);
        }

        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
        }

        setMessage("Login successful!");
        setMessageType("success");

        setTimeout(() => navigate("/"), 1000);
      } else {
        setMessage("Registration successful! Please login.");
        setMessageType("success");

        setTimeout(() => switchTab("login"), 1500);
      }
    } catch (error) {
      setMessage(
        error.message || "Unable to connect to the server. Please try again."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#D5D8DD] bg-white py-3.5 pl-11 pr-4 text-sm text-[#102D22] outline-none transition placeholder:text-[#929A96] focus:border-[#087F6C] focus:ring-4 focus:ring-[#087F6C]/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#102D22]";

  const requiredStar = <span className="text-red-500">*</span>;

  return (
    <section className="min-h-screen bg-[#F5F6F8] px-4 py-12 md:px-8">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[30px] bg-white shadow-[0_20px_70px_rgba(16,45,34,0.10)] lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="relative hidden min-h-[750px] flex-col justify-between overflow-hidden bg-[#102D22] p-12 text-white lg:flex">

          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-28 -left-20 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute right-16 top-52 h-32 w-32 rounded-full bg-[#C6F367]/10 blur-2xl" />

          <div className="relative z-10">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C6F367] text-[#102D22]">
                <HeartPulse size={27} />
              </div>

              <span className="font-['Syne'] text-2xl font-bold">
                CareSync
              </span>
            </Link>
          </div>

          <div className="relative z-10 max-w-md">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
              <ShieldCheck size={17} className="text-[#C6F367]" />
              Trusted Healthcare Platform
            </span>

            <h1 className="mb-6 font-['Syne'] text-5xl font-bold leading-tight">
              Your Health,
              <br />
              <span className="text-[#C6F367]">Our Priority.</span>
            </h1>

            <p className="text-lg leading-8 text-white/75">
              Connect with experienced doctors, book appointments and
              manage your healthcare journey with confidence.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Find trusted healthcare professionals",
                "Book appointments with ease",
                "Manage your healthcare journey",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C6F367]/20 text-[#C6F367]">
                    <ShieldCheck size={16} />
                  </div>
                  <span className="text-sm text-white/90">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="relative z-10 text-sm text-white/50">
            © 2026 CareSync. All rights reserved.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="px-6 py-10 sm:px-10 lg:px-12 lg:py-14">

          <div className="mb-8 text-center lg:text-left">
            <Link
              to="/"
              className="mb-7 inline-flex items-center gap-2 lg:hidden"
            >
              <HeartPulse className="text-[#087F6C]" size={30} />
              <span className="font-['Syne'] text-2xl font-bold text-[#102D22]">
                CareSync
              </span>
            </Link>

            <span className="mb-3 block text-sm font-semibold uppercase tracking-[3px] text-[#087F6C]">
              Welcome to CareSync
            </span>

            <h2 className="font-['Syne'] text-3xl font-bold text-[#102D22] sm:text-4xl">
              {activeTab === "login"
                ? "Welcome Back"
                : isDoctor
                ? "Doctor Registration"
                : "Create Account"}
            </h2>

            <p className="mt-3 text-sm text-[#68736D]">
              {activeTab === "login"
                ? "Login to continue your healthcare journey."
                : isDoctor
                ? "Join our network of healthcare professionals."
                : "Create your account to get started."}
            </p>
          </div>

          {/* TABS */}
          <div className="mb-8 grid grid-cols-3 rounded-xl bg-[#EAF5EF] p-1">
            {[
              { id: "login", label: "Login" },
              { id: "register", label: "Patient" },
              { id: "doctor", label: "Doctor" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab.id)}
                className={`rounded-lg px-2 py-3 text-sm font-semibold transition ${
                  activeTab === tab.id
                    ? "bg-[#087F6C] text-white shadow-md"
                    : "text-[#68736D] hover:text-[#087F6C]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* FULL NAME */}
            {(isRegister || isDoctor) && (
              <div>
                <label className={labelClass}>
                  Full Name {requiredStar}
                </label>
                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                  />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={updateField}
                    placeholder="Enter your full name"
                    className={inputClass}
                    required
                  />
                </div>
              </div>
            )}

            {/* EMAIL */}
            <div>
              <label className={labelClass}>
                Email Address {requiredStar}
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={updateField}
                  placeholder="Enter your email"
                  className={inputClass}
                  required
                />
              </div>
            </div>

            {/* PHONE */}
            {(isRegister || isDoctor) && (
              <div>
                <label className={labelClass}>
                  Phone Number {requiredStar}
                </label>
                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "").slice(0, 10);
                      setFormData({ ...formData, phone: value });
                      setMessage("");
                    }}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className={inputClass}
                    required
                  />
                </div>
              </div>
            )}

            {/* DOCTOR FIELDS */}
            {isDoctor && (
              <>
                <div>
                  <label className={labelClass}>
                    Specialization {requiredStar}
                  </label>
                  <div className="relative">
                    <Stethoscope
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                    />
                    <input
                      type="text"
                      name="specialization"
                      value={formData.specialization}
                      onChange={updateField}
                      placeholder="e.g. Cardiologist"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    Qualification {requiredStar}
                  </label>
                  <div className="relative">
                    <GraduationCap
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                    />
                    <input
                      type="text"
                      name="qualification"
                      value={formData.qualification}
                      onChange={updateField}
                      placeholder="e.g. MBBS, MD"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    Years of Experience {requiredStar}
                  </label>
                  <div className="relative">
                    <BriefcaseMedical
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                    />
                    <input
                      type="number"
                      name="experience"
                      value={formData.experience}
                      onChange={updateField}
                      placeholder="Years of experience"
                      min="0"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    Hospital / Clinic {requiredStar}
                  </label>
                  <div className="relative">
                    <Building2
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                    />
                    <input
                      type="text"
                      name="hospital"
                      value={formData.hospital}
                      onChange={updateField}
                      placeholder="Hospital or clinic name"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>
              </>
            )}

            {/* PASSWORD */}
            <div>
              <label className={labelClass}>
                Password {requiredStar}
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={updateField}
                  placeholder="Enter your password"
                  className={`${inputClass} pr-12`}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            {(isRegister || isDoctor) && (
              <div>
                <label className={labelClass}>
                  Confirm Password {requiredStar}
                </label>
                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                  />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={updateField}
                    placeholder="Confirm your password"
                    className={`${inputClass} pr-12`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* MESSAGE */}
            {message && (
              <div
                className={`rounded-xl px-4 py-3 text-sm font-medium ${
                  messageType === "success"
                    ? "border border-green-200 bg-green-50 text-green-700"
                    : "border border-red-200 bg-red-50 text-red-600"
                }`}
                role="alert"
              >
                {message}
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#087F6C] py-4 font-semibold text-white shadow-lg shadow-[#087F6C]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#065D50] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Please wait..."
                : activeTab === "login"
                ? "Login to Account"
                : isDoctor
                ? "Register as Doctor"
                : "Create Patient Account"}

              {!loading && <ArrowRight size={19} />}
            </button>

            {activeTab === "login" && (
              <p className="text-center text-sm text-[#68736D]">
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => switchTab("register")}
                  className="font-bold text-[#087F6C] hover:text-[#102D22]"
                >
                  Register now
                </button>
              </p>
            )}

            {(isRegister || isDoctor) && (
              <p className="text-center text-sm text-[#68736D]">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => switchTab("login")}
                  className="font-bold text-[#087F6C] hover:text-[#102D22]"
                >
                  Login
                </button>
              </p>
            )}
          </form>

          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#929A96]">
            <ShieldCheck size={15} />
            Your information is protected with CareSync.
          </div>
        </div>
      </div>
    </section>
  );
}