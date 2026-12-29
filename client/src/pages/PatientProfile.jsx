import { useEffect, useState } from "react";
import {
  UserRound,
  Camera,
  Save,
  Pencil,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Droplets,
  HeartPulse,
  ShieldCheck,
  ArrowLeft,
  Activity,
  X,
  User,
  AlertCircle,
  CheckCircle2,
  BriefcaseMedical,
  Plus,
} from "lucide-react";
import { Link } from "react-router-dom";

const initialProfile = {
  name: "",
  email: "",
  phone: "",
  dob: "",
  gender: "",
  bloodGroup: "",
  address: "",
  emergencyContact: "",
  medicalInfo: "",
  allergies: "",
  image: "",
};

export default function PatientProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [originalProfile, setOriginalProfile] = useState(initialProfile);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem("patientProfile");
      const savedUser = localStorage.getItem("caresync_user");

      const user = savedUser ? JSON.parse(savedUser) : {};

      const loaded = savedProfile
        ? {
            ...initialProfile,
            ...JSON.parse(savedProfile),
          }
        : {
            ...initialProfile,
          };

      loaded.name = loaded.name || user.name || "";
      loaded.email = loaded.email || user.email || "";

      setProfile(loaded);
      setOriginalProfile(loaded);
    } catch (error) {
      console.error("Profile loading error:", error);
    }
  }, []);

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);

    setTimeout(() => {
      setMessage("");
    }, 4000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showMessage("Please select a valid image.", "error");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showMessage("Image must be smaller than 2 MB.", "error");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfile((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.onerror = () => {
      showMessage("Unable to upload image.", "error");
    };

    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!profile.name.trim()) {
      showMessage("Please enter your full name.", "error");
      return;
    }

    if (!profile.email.trim()) {
      showMessage("Please enter your email address.", "error");
      return;
    }

    try {
      localStorage.setItem("patientProfile", JSON.stringify(profile));

      setOriginalProfile(profile);
      setEditing(false);

      showMessage("Your profile has been updated successfully!");
    } catch (error) {
      console.error("Profile saving error:", error);
      showMessage("Unable to save profile. Please try again.", "error");
    }
  };

  const handleCancel = () => {
    setProfile(originalProfile);
    setEditing(false);
    setMessage("");
  };

  const inputClass =
    "w-full rounded-xl border border-[#E5EBE7] bg-[#FAFCFA] px-4 py-3.5 text-sm text-[#102D22] outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#087F6C] focus:bg-white focus:ring-4 focus:ring-[#087F6C]/10 disabled:cursor-not-allowed disabled:bg-[#F4F7F4] disabled:text-gray-500";

  const labelClass =
    "mb-2.5 block text-sm font-semibold text-[#183B30]";

  const sectionClass =
    "rounded-[26px] border border-[#E8EEE9] bg-white p-6 shadow-[0_8px_35px_rgba(16,45,34,0.035)] sm:p-8";

  const iconBox =
    "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF5EF] text-[#087F6C]";

  return (
    <div className="min-h-screen bg-[#F5F8F6] pb-20">

      {/* Top Banner */}
      <div className="relative overflow-hidden bg-[#103D34] px-5 py-12 sm:px-10 sm:py-16">

        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[45px] border-white/5" />
        <div className="absolute -bottom-40 right-1/3 h-80 w-80 rounded-full border-[50px] border-[#C6F367]/10" />

        <div className="relative mx-auto max-w-7xl">

          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-[#C6F367]"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C6F367]/30 bg-[#C6F367]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#C6F367]">
                <ShieldCheck size={15} />
                Patient Dashboard
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                My <span className="text-[#C6F367]">Profile</span>
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
                Manage your personal details, health information and
                preferences in one place.
              </p>
            </div>

            {!editing ? (
              <button
                type="button"
                onClick={() => {
                  setEditing(true);
                  setMessage("");
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C6F367] px-6 py-3.5 text-sm font-bold text-[#102D22] shadow-lg transition hover:-translate-y-1 hover:bg-[#D3FF83]"
              >
                <Pencil size={17} />
                Edit Profile
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <X size={17} />
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C6F367] px-5 py-3.5 text-sm font-bold text-[#102D22] transition hover:bg-[#D3FF83]"
                >
                  <Save size={17} />
                  Save
                </button>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto -mt-5 max-w-7xl px-4 sm:px-8">

        {/* Notification */}
        {message && (
          <div
            className={`mb-6 flex items-center gap-3 rounded-xl border px-5 py-4 text-sm font-semibold shadow-sm ${
              messageType === "success"
                ? "border-[#C6F367] bg-[#F3FAE9] text-[#176044]"
                : "border-red-200 bg-red-50 text-red-600"
            }`}
          >
            {messageType === "success" ? (
              <CheckCircle2 size={19} />
            ) : (
              <AlertCircle size={19} />
            )}
            {message}
          </div>
        )}

        <form onSubmit={handleSave}>

          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">

            {/* Profile Sidebar */}
            <aside className="space-y-6 lg:col-span-4">

              {/* Profile Card */}
              <div className="overflow-hidden rounded-[26px] border border-[#E8EEE9] bg-white shadow-[0_8px_35px_rgba(16,45,34,0.04)]">

                <div className="h-24 bg-gradient-to-r from-[#103D34] to-[#087F6C]" />

                <div className="px-6 pb-7">

                  <div className="-mt-16 flex justify-center">

                    <div className="relative">

                      <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-[5px] border-white bg-[#EAF5EF] shadow-lg">

                        {profile.image ? (
                          <img
                            src={profile.image}
                            alt="Patient"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <UserRound
                            size={58}
                            strokeWidth={1.4}
                            className="text-[#087F6C]"
                          />
                        )}

                      </div>

                      {editing && (
                        <label className="absolute bottom-1 right-1 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-4 border-white bg-[#C6F367] text-[#102D22] shadow-md transition hover:scale-110">
                          <Camera size={17} />

                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="hidden"
                          />
                        </label>
                      )}

                    </div>
                  </div>

                  <div className="mt-5 text-center">

                    <h2 className="text-xl font-bold text-[#102D22]">
                      {profile.name || "Patient Name"}
                    </h2>

                    <p className="mt-1 text-sm text-gray-400">
                      {profile.email || "Add your email address"}
                    </p>

                    <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#EAF5EF] px-4 py-2 text-xs font-bold text-[#087F6C]">
                      <ShieldCheck size={15} />
                      Verified Patient
                    </div>

                  </div>

                  <div className="my-7 border-t border-[#EDF1ED]" />

                  <h3 className="mb-5 text-xs font-bold uppercase tracking-[1.5px] text-gray-400">
                    Personal Overview
                  </h3>

                  <div className="space-y-5">

                    <div className="flex items-center gap-4">
                      <div className={iconBox}>
                        <Phone size={19} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-gray-400">Phone Number</p>
                        <p className="mt-1 break-all text-sm font-semibold text-[#102D22]">
                          {profile.phone || "Not added"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className={iconBox}>
                        <CalendarDays size={19} />
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">Date of Birth</p>
                        <p className="mt-1 text-sm font-semibold text-[#102D22]">
                          {profile.dob || "Not added"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className={iconBox}>
                        <Droplets size={19} />
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">Blood Group</p>
                        <p className="mt-1 text-sm font-semibold text-[#102D22]">
                          {profile.bloodGroup || "Not added"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className={iconBox}>
                        <MapPin size={19} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-gray-400">Address</p>
                        <p className="mt-1 break-words text-sm font-semibold text-[#102D22]">
                          {profile.address || "Not added"}
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              {/* Health Reminder */}
              <div className="relative overflow-hidden rounded-[26px] bg-[#103D34] p-7 text-white">

                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full border-[25px] border-white/5" />

                <div className="relative">

                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C6F367] text-[#102D22]">
                    <HeartPulse size={24} />
                  </div>

                  <h3 className="text-lg font-bold">
                    Your Health Matters
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/65">
                    Keep your medical information up to date to help doctors
                    provide better and more personalized care.
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#C6F367]">
                    <ShieldCheck size={16} />
                    Your health information is important
                  </div>

                </div>
              </div>

            </aside>

            {/* Details Section */}
            <div className="space-y-7 lg:col-span-8">

              {/* Personal Information */}
              <section className={sectionClass}>

                <div className="mb-8 flex items-center gap-4">

                  <div className={iconBox}>
                    <User size={22} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-[#102D22]">
                      Personal Information
                    </h2>
                    <p className="mt-1 text-sm text-gray-400">
                      Your basic personal details
                    </p>
                  </div>

                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={profile.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      disabled={!editing}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Email Address *</label>
                    <div className="relative">
                      <Mail
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                      />
                      <input
                        type="email"
                        name="email"
                        value={profile.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        disabled={!editing}
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Phone Number</label>
                    <div className="relative">
                      <Phone
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                      />
                      <input
                        type="tel"
                        name="phone"
                        value={profile.phone}
                        onChange={handleChange}
                        placeholder="Enter phone number"
                        disabled={!editing}
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Date of Birth</label>
                    <input
                      type="date"
                      name="dob"
                      value={profile.dob}
                      onChange={handleChange}
                      disabled={!editing}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Gender</label>
                    <select
                      name="gender"
                      value={profile.gender}
                      onChange={handleChange}
                      disabled={!editing}
                      className={inputClass}
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                      <option value="Prefer not to say">
                        Prefer not to say
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Blood Group</label>
                    <select
                      name="bloodGroup"
                      value={profile.bloodGroup}
                      onChange={handleChange}
                      disabled={!editing}
                      className={inputClass}
                    >
                      <option value="">Select Blood Group</option>
                      {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                        (group) => (
                          <option key={group} value={group}>
                            {group}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>Address</label>
                    <div className="relative">
                      <MapPin
                        size={17}
                        className="absolute left-4 top-4 text-[#087F6C]"
                      />
                      <textarea
                        name="address"
                        value={profile.address}
                        onChange={handleChange}
                        placeholder="Enter your complete address"
                        rows="3"
                        disabled={!editing}
                        className={`${inputClass} resize-none pl-11`}
                      />
                    </div>
                  </div>

                </div>
              </section>

              {/* Medical Information */}
              <section className={sectionClass}>

                <div className="mb-8 flex items-center gap-4">

                  <div className={iconBox}>
                    <BriefcaseMedical size={22} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-[#102D22]">
                      Medical Information
                    </h2>
                    <p className="mt-1 text-sm text-gray-400">
                      Your health and medical details
                    </p>
                  </div>

                </div>

                <div className="space-y-6">

                  <div>
                    <label className={labelClass}>
                      Emergency Contact Number
                    </label>
                    <input
                      type="tel"
                      name="emergencyContact"
                      value={profile.emergencyContact}
                      onChange={handleChange}
                      placeholder="Enter emergency contact number"
                      disabled={!editing}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Existing Medical Conditions
                    </label>
                    <textarea
                      name="medicalInfo"
                      value={profile.medicalInfo}
                      onChange={handleChange}
                      placeholder="Mention any existing medical conditions..."
                      rows="4"
                      disabled={!editing}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Allergies
                    </label>
                    <textarea
                      name="allergies"
                      value={profile.allergies}
                      onChange={handleChange}
                      placeholder="Mention any known allergies..."
                      rows="3"
                      disabled={!editing}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                </div>
              </section>

              {/* Save Buttons */}
              {editing && (
                <div className="flex flex-col justify-end gap-3 sm:flex-row">

                  <button
                    type="button"
                    onClick={handleCancel}
                    className="rounded-xl border border-[#E1EAE3] bg-white px-7 py-3.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087F6C] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#087F6C]/15 transition hover:-translate-y-1 hover:bg-[#065F50]"
                  >
                    <Save size={18} />
                    Save Changes
                  </button>

                </div>
              )}

            </div>
          </div>
        </form>
      </main>
    </div>
  );
}