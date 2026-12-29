import { useEffect, useState } from "react";
import {
  Stethoscope,
  Camera,
  Save,
  Pencil,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Building2,
  BriefcaseMedical,
  IndianRupee,
  UserRound,
  ShieldCheck,
  ArrowLeft,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";

const initialProfile = {
  name: "",
  email: "",
  phone: "",
  specialization: "",
  qualification: "",
  experience: "",
  clinic: "",
  consultationFee: "",
  address: "",
  about: "",
  image: "",
};

export default function DoctorProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [editMode, setEditMode] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const savedProfile = localStorage.getItem("doctorProfile");
    const currentUser = JSON.parse(
      localStorage.getItem("caresync_user") || "null"
    );

    if (savedProfile) {
      setProfile({ ...initialProfile, ...JSON.parse(savedProfile) });
    } else if (currentUser) {
      setProfile((prev) => ({
        ...prev,
        name: currentUser.name || "",
        email: currentUser.email || "",
      }));
    }
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfile((prev) => ({ ...prev, image: reader.result }));
    };

    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();

    localStorage.setItem("doctorProfile", JSON.stringify(profile));
    setEditMode(false);
    setMessage("Doctor profile saved successfully!");

    setTimeout(() => setMessage(""), 3000);
  };

  const inputClass =
    "w-full rounded-xl border border-[#DDE8E1] bg-white px-4 py-3 text-sm text-[#102D22] outline-none transition focus:border-[#087F6C] focus:ring-2 focus:ring-[#087F6C]/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#294638]";

  const fields = [
    { label: "Full Name", name: "name", icon: UserRound, type: "text" },
    { label: "Email Address", name: "email", icon: Mail, type: "email" },
    { label: "Phone Number", name: "phone", icon: Phone, type: "tel" },
    {
      label: "Specialization",
      name: "specialization",
      icon: Stethoscope,
      type: "text",
    },
    {
      label: "Qualification",
      name: "qualification",
      icon: GraduationCap,
      type: "text",
    },
    {
      label: "Years of Experience",
      name: "experience",
      icon: BriefcaseMedical,
      type: "number",
    },
    {
      label: "Hospital / Clinic",
      name: "clinic",
      icon: Building2,
      type: "text",
    },
    {
      label: "Consultation Fee (₹)",
      name: "consultationFee",
      icon: IndianRupee,
      type: "number",
    },
    {
      label: "Clinic Address",
      name: "address",
      icon: MapPin,
      type: "text",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F8F5] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        <Link
          to="/"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#087F6C] hover:text-[#102D22]"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="mb-8">
          <span className="rounded-full bg-[#E6F3E9] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#087F6C]">
            Doctor Account
          </span>

          <h1 className="mt-4 text-3xl font-bold text-[#102D22] sm:text-4xl">
            Doctor Profile
          </h1>

          <p className="mt-2 text-sm text-[#718078]">
            Manage your professional information and consultation details.
          </p>
        </div>

        {message && (
          <div className="mb-5 rounded-xl border border-[#B7E4C7] bg-[#EAF8EF] px-5 py-3 text-sm font-medium text-[#087F6C]">
            {message}
          </div>
        )}

        <div className="overflow-hidden rounded-3xl border border-[#E1EAE3] bg-white shadow-sm">

          {/* Profile Header */}
          <div className="relative bg-[#102D22] px-6 py-9 sm:px-10">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#C6F367]/10 blur-2xl" />

            <div className="relative flex flex-col items-center gap-5 sm:flex-row">
              <div className="relative">
                <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-[#C6F367] bg-[#EAF5EF]">
                  {profile.image ? (
                    <img
                      src={profile.image}
                      alt="Doctor"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Stethoscope size={45} className="text-[#087F6C]" />
                  )}
                </div>

                {editMode && (
                  <label className="absolute bottom-0 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#C6F367] text-[#102D22] shadow-lg">
                    <Camera size={17} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImage}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div className="text-center sm:text-left">
                <p className="text-sm font-medium text-[#C6F367]">
                  Healthcare Professional
                </p>

                <h2 className="mt-1 text-2xl font-bold text-white">
                  {profile.name || "Doctor Name"}
                </h2>

                <p className="mt-1 text-sm text-white/60">
                  {profile.specialization || "Your Specialization"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setEditMode(!editMode)}
                className="mt-2 inline-flex items-center gap-2 rounded-xl bg-[#C6F367] px-5 py-3 text-sm font-bold text-[#102D22] transition hover:bg-white sm:ml-auto sm:mt-0"
              >
                <Pencil size={16} />
                {editMode ? "Cancel Edit" : "Edit Profile"}
              </button>
            </div>
          </div>

          {/* Profile Form */}
          <form onSubmit={handleSave} className="p-6 sm:p-10">

            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#087F6C]">
                <UserRound size={21} />
              </div>

              <div>
                <h3 className="font-bold text-[#102D22]">
                  Contact Information
                </h3>
                <p className="text-xs text-[#819087]">
                  Your contact and clinic details
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((field) => {
                const Icon = field.icon;

                return (
                  <div key={field.name}>
                    <label className={labelClass}>
                      {field.label}
                    </label>

                    <div className="relative">
                      <Icon
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#819087]"
                      />

                      <input
                        type={field.type}
                        name={field.name}
                        value={profile[field.name]}
                        onChange={handleChange}
                        disabled={!editMode}
                        min={field.type === "number" ? "0" : undefined}
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                        className={`${inputClass} pl-11 disabled:bg-[#F7F9F7] disabled:text-[#718078]`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* About Doctor */}
            <div className="mb-5 mt-10 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#087F6C]">
                <BriefcaseMedical size={22} />
              </div>

              <div>
                <h3 className="font-bold text-[#102D22]">
                  Professional Biography
                </h3>
                <p className="text-xs text-[#819087]">
                  Tell patients about your experience and services
                </p>
              </div>
            </div>

            <label className={labelClass}>About Doctor</label>

            <textarea
              name="about"
              value={profile.about}
              onChange={handleChange}
              disabled={!editMode}
              rows="5"
              placeholder="Write a short introduction about your medical experience, expertise and services..."
              className={`${inputClass} resize-none disabled:bg-[#F7F9F7]`}
            />

            <div className="mt-8 flex flex-col gap-3 border-t border-[#E8EEE9] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-xs text-[#819087]">
                <ShieldCheck size={17} className="text-[#087F6C]" />
                Your profile details are stored in this browser.
              </div>

              {editMode && (
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087F6C] px-7 py-3 font-bold text-white transition hover:bg-[#102D22]"
                >
                  <Save size={17} />
                  Save Changes
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}