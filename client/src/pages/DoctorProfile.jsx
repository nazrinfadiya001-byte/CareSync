import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  Stethoscope,
  CalendarDays,
  Clock,
  MapPin,
  GraduationCap,
  IndianRupee,
  Camera,
  Save,
  FileText,
  Building2,
} from "lucide-react";

const STORAGE_KEY = "doctorProfile";

const initialProfile = {
  name: "",
  email: "",
  phone: "",
  gender: "",
  dob: "",
  specialization: "",
  qualification: "",
  experience: "",
  clinic: "",
  fee: "",
  address: "",
  about: "",
  image: "",
};

function InputField({
  label,
  name,
  value,
  onChange,
  type = "text",
  icon: Icon,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#102D22]">
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
          />
        )}

        <input
          type={type}
          name={name}
          value={value ?? ""}
          onChange={onChange}
          className={`w-full rounded-xl border border-gray-200 bg-white py-3 text-sm text-[#102D22] outline-none transition focus:border-[#087F6C] focus:ring-2 focus:ring-[#087F6C]/10 ${
            Icon ? "pl-11 pr-4" : "px-4"
          }`}
        />
      </div>
    </div>
  );
}

function SelectField({ label, name, value, onChange, options }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#102D22]">
        {label}
      </label>

      <select
        name={name}
        value={value ?? ""}
        onChange={onChange}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#102D22] outline-none focus:border-[#087F6C] focus:ring-2 focus:ring-[#087F6C]/10"
      >
        <option value="">Select {label}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function DoctorProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem(STORAGE_KEY);

      if (storedProfile) {
        setProfile({
          ...initialProfile,
          ...JSON.parse(storedProfile),
        });
      }
    } catch (error) {
      console.error("Unable to load doctor profile:", error);
    }
  }, []);

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSaved(false);
  };

  // Upload profile image
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setProfile((previous) => ({
        ...previous,
        image: reader.result,
      }));

      setSaved(false);
    };

    reader.readAsDataURL(file);
  };

  // Save profile
  const handleSave = (e) => {
    e.preventDefault();

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      setSaved(true);
      alert("Doctor profile saved successfully!");
    } catch (error) {
      console.error("Unable to save profile:", error);
      alert("Unable to save profile. Please try another image.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-[#087F6C]">
            DOCTOR DASHBOARD
          </p>

          <h1 className="text-3xl font-bold text-[#102D22]">
            Doctor Profile
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your professional and personal information.
          </p>
        </div>

        <form onSubmit={handleSave}>

          {/* Profile Card */}
          <div className="mb-6 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col items-center gap-5 sm:flex-row">

              <div className="relative">
                <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-[#EAF5EF] bg-[#EAF5EF]">
                  {profile.image ? (
                    <img
                      src={profile.image}
                      alt="Doctor profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <UserRound size={48} className="text-[#087F6C]" />
                  )}
                </div>

                <label className="absolute bottom-0 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#087F6C] text-white shadow-md hover:bg-[#102D22]">
                  <Camera size={17} />

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="text-center sm:text-left">
                <h2 className="text-xl font-bold text-[#102D22]">
                  {profile.name || "Doctor Name"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {profile.specialization || "Your Specialization"}
                </p>

                <p className="mt-2 text-xs font-medium text-[#087F6C]">
                  Upload your professional profile photo
                </p>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="mb-6 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[#EAF5EF] p-3">
                <UserRound className="text-[#087F6C]" size={21} />
              </div>

              <div>
                <h2 className="font-bold text-[#102D22]">
                  Personal Information
                </h2>
                <p className="text-sm text-gray-500">
                  Enter your personal details
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <InputField
                label="Full Name"
                name="name"
                value={profile.name}
                onChange={handleChange}
                icon={UserRound}
              />

              <InputField
                label="Email Address"
                name="email"
                type="email"
                value={profile.email}
                onChange={handleChange}
                icon={Mail}
              />

              <InputField
                label="Phone Number"
                name="phone"
                type="tel"
                value={profile.phone}
                onChange={handleChange}
                icon={Phone}
              />

              <SelectField
                label="Gender"
                name="gender"
                value={profile.gender}
                onChange={handleChange}
                options={["Male", "Female", "Other"]}
              />

              <InputField
                label="Date of Birth"
                name="dob"
                type="date"
                value={profile.dob}
                onChange={handleChange}
                icon={CalendarDays}
              />
            </div>
          </div>

          {/* Professional Information */}
          <div className="mb-6 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[#EAF5EF] p-3">
                <Stethoscope className="text-[#087F6C]" size={21} />
              </div>

              <div>
                <h2 className="font-bold text-[#102D22]">
                  Professional Information
                </h2>
                <p className="text-sm text-gray-500">
                  Add your medical qualifications and experience
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <InputField
                label="Specialization"
                name="specialization"
                value={profile.specialization}
                onChange={handleChange}
                icon={Stethoscope}
              />

              <InputField
                label="Qualification"
                name="qualification"
                value={profile.qualification}
                onChange={handleChange}
                icon={GraduationCap}
              />

              <InputField
                label="Years of Experience"
                name="experience"
                type="number"
                value={profile.experience}
                onChange={handleChange}
                icon={Clock}
              />

              <InputField
                label="Consultation Fee (₹)"
                name="fee"
                type="number"
                value={profile.fee}
                onChange={handleChange}
                icon={IndianRupee}
              />

              <InputField
                label="Clinic / Hospital Name"
                name="clinic"
                value={profile.clinic}
                onChange={handleChange}
                icon={Building2}
              />

              <InputField
                label="Clinic Address"
                name="address"
                value={profile.address}
                onChange={handleChange}
                icon={MapPin}
              />
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold text-[#102D22]">
                About Doctor
              </label>

              <textarea
                name="about"
                value={profile.about}
                onChange={handleChange}
                rows="5"
                placeholder="Write something about your medical experience and expertise..."
                className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#102D22] outline-none focus:border-[#087F6C] focus:ring-2 focus:ring-[#087F6C]/10"
              />
            </div>
          </div>

          {/* Save Button */}
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#102D22] p-6 sm:flex-row">
            <div>
              <h3 className="font-semibold text-white">
                Save Your Profile
              </h3>

              <p className="mt-1 text-sm text-gray-300">
                Save your changes to update your doctor profile.
              </p>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C6F367] px-7 py-3 font-bold text-[#102D22] transition hover:bg-[#b5e653] sm:w-auto"
            >
              <Save size={18} />
              Save Profile
            </button>
          </div>

          {saved && (
            <p className="mt-4 text-center text-sm font-semibold text-[#087F6C]">
              Profile saved successfully!
            </p>
          )}

        </form>
      </div>
    </div>
  );
}