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
  CheckCircle2,
  User,
  PhoneCall,
  FileText,
  Stethoscope,
  AlertCircle,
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
  allergies: "",
  medicalInfo: "",
  image: "",
};

export default function PatientProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [originalProfile, setOriginalProfile] = useState(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem("patientProfile");
      const loggedUser = localStorage.getItem("caresync_user");

      let userData = {};

      if (loggedUser) {
        userData = JSON.parse(loggedUser);
      }

      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);

        const updatedProfile = {
          ...initialProfile,
          ...parsed,
        };

        setProfile(updatedProfile);
        setOriginalProfile(updatedProfile);
      } else {
        const updatedProfile = {
          ...initialProfile,
          name: userData.name || "",
          email: userData.email || "",
        };

        setProfile(updatedProfile);
        setOriginalProfile(updatedProfile);
      }
    } catch (error) {
      console.error("Unable to load patient profile:", error);
    }
  }, []);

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
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Image size should be less than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfile((prev) => ({
        ...prev,
        image: reader.result,
      }));
      setMessage("");
    };

    reader.readAsDataURL(file);
  };

  const handleEdit = () => {
    setOriginalProfile(profile);
    setIsEditing(true);
    setMessage("");
  };

  const handleCancel = () => {
    setProfile(originalProfile);
    setIsEditing(false);
    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!profile.name.trim()) {
      setMessage("Please enter your full name.");
      return;
    }

    if (profile.phone && !/^[0-9]{10}$/.test(profile.phone)) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    if (
      profile.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)
    ) {
      setMessage("Please enter a valid email address.");
      return;
    }

    try {
      localStorage.setItem("patientProfile", JSON.stringify(profile));

      setOriginalProfile(profile);
      setIsEditing(false);
      setMessage("Profile updated successfully!");
    } catch (error) {
      console.error("Unable to save profile:", error);
      setMessage("Unable to save profile. Please try again.");
    }
  };

  const calculateAge = (dob) => {
    if (!dob) return "";

    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 &&
        today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age >= 0 ? age : "";
  };

  const inputClass =
    "w-full bg-[#F8FAF9] border border-[#E3EAE5] rounded-xl px-4 py-3.5 text-sm text-[#102D22] outline-none transition focus:border-[#087F6C] focus:ring-2 focus:ring-[#087F6C]/10 disabled:bg-[#F5F6F8] disabled:text-gray-600";

  const labelClass =
    "block text-sm font-semibold text-[#102D22] mb-2";

  const SectionHeading = ({ icon: Icon, title, subtitle }) => (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-11 h-11 rounded-xl bg-[#EAF5EF] flex items-center justify-center">
        <Icon size={21} className="text-[#087F6C]" />
      </div>

      <div>
        <h3 className="text-lg font-bold text-[#102D22]">
          {title}
        </h3>

        <p className="text-xs text-gray-400 mt-1">
          {subtitle}
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F6F8] pt-28 pb-16">

      <div className="max-w-6xl mx-auto px-5 md:px-8">

        {/* BREADCRUMB */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-7">
          <Link
            to="/"
            className="hover:text-[#087F6C] transition"
          >
            Home
          </Link>

          <span>/</span>

          <span className="text-[#087F6C] font-semibold">
            Patient Profile
          </span>
        </div>

        {/* PAGE TITLE */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">

          <div>
            <p className="text-xs font-bold tracking-[3px] uppercase text-[#087F6C] mb-3">
              MY ACCOUNT
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-[#102D22]">
              Patient Profile
            </h1>

            <p className="text-gray-500 mt-2 text-sm">
              Manage your personal information and health details.
            </p>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#087F6C] hover:text-[#102D22]"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

        </div>

        {/* PROFILE HERO */}
        <div className="relative bg-[#102D22] rounded-[28px] overflow-hidden mb-8">

          <div className="absolute -right-20 -top-28 w-80 h-80 rounded-full bg-[#087F6C]/30 blur-3xl" />

          <div className="absolute right-20 bottom-0 w-48 h-48 rounded-full bg-[#C6F367]/10 blur-3xl" />

          <div className="relative z-10 p-6 md:p-10">

            <div className="flex flex-col md:flex-row md:items-center gap-7">

              {/* PROFILE IMAGE */}
              <div className="relative w-fit">

                <div className="w-32 h-32 md:w-36 md:h-36 rounded-full border-[5px] border-[#C6F367] bg-[#EAF5EF] overflow-hidden flex items-center justify-center">

                  {profile.image ? (
                    <img
                      src={profile.image}
                      alt="Patient"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserRound
                      size={65}
                      className="text-[#087F6C]"
                    />
                  )}

                </div>

                {isEditing && (
                  <label className="absolute bottom-1 right-1 w-11 h-11 rounded-full bg-[#C6F367] flex items-center justify-center cursor-pointer shadow-lg hover:scale-105 transition">

                    <Camera
                      size={20}
                      className="text-[#102D22]"
                    />

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />

                  </label>
                )}

              </div>

              {/* PROFILE INFORMATION */}
              <div className="flex-1">

                <div className="flex flex-wrap items-center gap-3 mb-3">

                  <span className="bg-[#C6F367] text-[#102D22] text-xs font-bold px-3 py-1.5 rounded-full">
                    PATIENT ACCOUNT
                  </span>

                  <span className="flex items-center gap-1.5 text-xs text-green-200">
                    <ShieldCheck size={15} />
                    Your Health Profile
                  </span>

                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  {profile.name || "Your Name"}
                </h2>

                <p className="text-gray-300 text-sm mt-2">
                  {profile.email || "Add your email address"}
                </p>

                <div className="flex flex-wrap gap-5 mt-5">

                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <CalendarDays
                      size={16}
                      className="text-[#C6F367]"
                    />

                    {profile.dob
                      ? `${calculateAge(profile.dob)} years old`
                      : "Age not added"}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Droplets
                      size={16}
                      className="text-[#C6F367]"
                    />

                    {profile.bloodGroup || "Blood group not added"}
                  </div>

                </div>

              </div>

              {/* EDIT BUTTON */}
              {!isEditing && (
                <button
                  onClick={handleEdit}
                  className="inline-flex items-center justify-center gap-2 bg-[#C6F367] text-[#102D22] px-6 py-3.5 rounded-xl font-bold text-sm hover:bg-white transition"
                >
                  <Pencil size={17} />
                  Edit Profile
                </button>
              )}

            </div>

          </div>

        </div>

        {/* SUCCESS / ERROR MESSAGE */}
        {message && (
          <div
            className={`mb-6 p-4 rounded-xl flex items-center gap-3 text-sm font-medium ${
              message.includes("successfully")
                ? "bg-[#EAF5EF] text-[#087F6C]"
                : "bg-red-50 text-red-600"
            }`}
          >
            {message.includes("successfully") ? (
              <CheckCircle2 size={19} />
            ) : (
              <AlertCircle size={19} />
            )}

            {message}
          </div>
        )}

        <form onSubmit={handleSave}>

          {/* PERSONAL INFORMATION */}
          <div className="bg-white rounded-[25px] p-6 md:p-8 border border-gray-100 shadow-sm mb-6">

            <SectionHeading
              icon={User}
              title="Personal Information"
              subtitle="Your basic personal details"
            />

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className={labelClass}>
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your full name"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                  />

                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="Enter your email"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Date of Birth
                </label>

                <div className="relative">
                  <CalendarDays
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                  />

                  <input
                    type="date"
                    name="dob"
                    value={profile.dob}
                    onChange={handleChange}
                    disabled={!isEditing}
                    max={new Date().toISOString().split("T")[0]}
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Gender
                </label>

                <select
                  name="gender"
                  value={profile.gender}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={inputClass}
                >
                  <option value="">Select Gender</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">
                    Prefer not to say
                  </option>
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Blood Group
                </label>

                <select
                  name="bloodGroup"
                  value={profile.bloodGroup}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={inputClass}
                >
                  <option value="">Select Blood Group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>

            </div>

            {/* ADDRESS */}
            <div className="mt-5">

              <label className={labelClass}>
                Residential Address
              </label>

              <div className="relative">

                <MapPin
                  size={18}
                  className="absolute left-4 top-4 text-[#087F6C]"
                />

                <textarea
                  name="address"
                  value={profile.address}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows="3"
                  placeholder="Enter your complete address"
                  className={`${inputClass} pl-11 resize-none`}
                />

              </div>

            </div>

          </div>

          {/* HEALTH INFORMATION */}
          <div className="bg-white rounded-[25px] p-6 md:p-8 border border-gray-100 shadow-sm mb-6">

            <SectionHeading
              icon={HeartPulse}
              title="Health Information"
              subtitle="Important health-related information"
            />

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className={labelClass}>
                  Allergies
                </label>

                <textarea
                  name="allergies"
                  value={profile.allergies}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows="4"
                  placeholder="Mention any known allergies"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Medical History
                </label>

                <textarea
                  name="medicalInfo"
                  value={profile.medicalInfo}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows="4"
                  placeholder="Mention previous medical conditions or important health information"
                  className={`${inputClass} resize-none`}
                />
              </div>

            </div>

          </div>

          {/* EMERGENCY CONTACT */}
          <div className="bg-white rounded-[25px] p-6 md:p-8 border border-gray-100 shadow-sm mb-6">

            <SectionHeading
              icon={PhoneCall}
              title="Emergency Contact"
              subtitle="Contact details for emergency situations"
            />

            <div>

              <label className={labelClass}>
                Emergency Contact Number
              </label>

              <div className="relative">

                <PhoneCall
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                />

                <input
                  type="tel"
                  name="emergencyContact"
                  value={profile.emergencyContact}
                  onChange={handleChange}
                  disabled={!isEditing}
                  maxLength={10}
                  placeholder="Enter emergency contact number"
                  className={`${inputClass} pl-11`}
                />

              </div>

            </div>

          </div>

          {/* HEALTH PROFILE SUMMARY */}
          <div className="grid sm:grid-cols-3 gap-4 mb-8">

            <div className="bg-[#EAF5EF] rounded-2xl p-5">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-4">
                <Activity
                  size={20}
                  className="text-[#087F6C]"
                />
              </div>

              <p className="text-xs text-gray-500">
                Profile Information
              </p>

              <h3 className="text-lg font-bold text-[#102D22] mt-1">
                {profile.name ? "Added" : "Pending"}
              </h3>
            </div>

            <div className="bg-[#EAF5EF] rounded-2xl p-5">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-4">
                <ShieldCheck
                  size={20}
                  className="text-[#087F6C]"
                />
              </div>

              <p className="text-xs text-gray-500">
                Contact Details
              </p>

              <h3 className="text-lg font-bold text-[#102D22] mt-1">
                {profile.phone && profile.email
                  ? "Added"
                  : "Incomplete"}
              </h3>
            </div>

            <div className="bg-[#EAF5EF] rounded-2xl p-5">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-4">
                <FileText
                  size={20}
                  className="text-[#087F6C]"
                />
              </div>

              <p className="text-xs text-gray-500">
                Health Details
              </p>

              <h3 className="text-lg font-bold text-[#102D22] mt-1">
                {profile.bloodGroup || "Not Added"}
              </h3>
            </div>

          </div>

          {/* ACTION BUTTONS */}
          {isEditing && (
            <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col sm:flex-row justify-end gap-3 shadow-sm">

              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition"
              >
                <X size={17} />
                Cancel
              </button>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#102D22] text-white font-bold hover:bg-[#087F6C] transition"
              >
                <Save size={18} />
                Save Changes
              </button>

            </div>
          )}

        </form>

        {/* PRIVACY NOTE */}
        <div className="flex items-start gap-3 mt-8 p-5 rounded-2xl bg-[#EAF5EF]">

          <ShieldCheck
            size={22}
            className="text-[#087F6C] shrink-0 mt-0.5"
          />

          <div>
            <h4 className="font-bold text-[#102D22] text-sm">
              Your Information Matters
            </h4>

            <p className="text-xs text-gray-500 leading-6 mt-1">
              Keep your contact and health information up to date.
              This demo stores your profile information in your
              browser's local storage.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}