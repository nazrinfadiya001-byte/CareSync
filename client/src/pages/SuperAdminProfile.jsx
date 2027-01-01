import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  Building2,
  CalendarDays,
  Pencil,
  Save,
  CheckCircle2,
  LockKeyhole,
} from "lucide-react";

const STORAGE_KEY = "caresync_superadmin_profile";

const defaultProfile = {
  name: "Super Admin",
  email: "admin@caresync.com",
  phone: "",
  department: "Administration",
  role: "Super Administrator",
};

export default function SuperAdminProfile() {
  const [profile, setProfile] = useState(defaultProfile);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem(STORAGE_KEY);

      if (storedProfile) {
        setProfile({
          ...defaultProfile,
          ...JSON.parse(storedProfile),
        });
      }
    } catch (error) {
      console.error("Unable to load admin profile:", error);
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleSave = (event) => {
    event.preventDefault();

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      setEditing(false);
      setSaved(true);
    } catch (error) {
      console.error("Unable to save admin profile:", error);
      alert("Unable to save profile. Please try again.");
    }
  };

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || "")
    .join("") || "SA";

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#E2EAE4] bg-[#F8FAF8] px-4 py-3 text-sm text-[#102D22] outline-none transition focus:border-[#087F6C] focus:bg-white focus:ring-2 focus:ring-[#087F6C]/10 disabled:cursor-not-allowed disabled:opacity-70";

  return (
    <div className="animate-dashboard space-y-6 pb-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#087F6C]">
            Account Management
          </p>

          <h2 className="mt-1 text-2xl font-bold text-[#102D22] md:text-3xl">
            My Profile
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Manage your administrator information and account details.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditing((prev) => !prev);
            setSaved(false);
          }}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#087F6C] px-5 py-3 text-sm font-semibold text-[#087F6C] transition hover:bg-[#EAF5EF]"
        >
          <Pencil size={16} />
          {editing ? "Cancel Editing" : "Edit Profile"}
        </button>
      </div>

      {/* Profile banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#102D22] p-6 text-white shadow-sm md:p-9">
        <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#087F6C]/30 blur-2xl" />
        <div className="absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-[#C6F367]/10 blur-2xl" />

        <div className="relative flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border-4 border-white/20 bg-[#C6F367] text-3xl font-extrabold text-[#102D22] shadow-lg">
            {initials}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-2xl font-bold">
                {profile.name}
              </h3>

              <span className="flex items-center gap-1 rounded-full bg-[#C6F367]/15 px-3 py-1 text-xs font-semibold text-[#C6F367]">
                <ShieldCheck size={14} />
                Verified Admin
              </span>
            </div>

            <p className="mt-2 text-sm text-white/65">
              {profile.role}
            </p>

            <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/70">
              <span className="flex items-center gap-2">
                <Mail size={14} />
                {profile.email}
              </span>

              <span className="flex items-center gap-2">
                <Building2 size={14} />
                {profile.department}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Success message */}
      {saved && (
        <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          <CheckCircle2 size={19} />
          Profile information saved successfully.
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Personal information */}
        <form
          onSubmit={handleSave}
          className="rounded-3xl border border-[#E8EEE9] bg-white p-5 shadow-sm sm:p-7 xl:col-span-2"
        >
          <div className="mb-7 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#102D22]">
                Personal Information
              </h3>
              <p className="mt-1 text-xs text-gray-400">
                Update your administrator profile details.
              </p>
            </div>

            <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#087F6C]">
              <UserRound size={20} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Name */}
            <div>
              <label className="text-sm font-semibold text-[#102D22]">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                disabled={!editing}
                required
                placeholder="Enter your name"
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-semibold text-[#102D22]">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!editing}
                required
                placeholder="Enter your email"
                className={inputClass}
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-semibold text-[#102D22]">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Enter your phone number"
                className={inputClass}
              />
            </div>

            {/* Department */}
            <div>
              <label className="text-sm font-semibold text-[#102D22]">
                Department
              </label>

              <input
                type="text"
                name="department"
                value={profile.department}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Enter department"
                className={inputClass}
              />
            </div>

            {/* Role */}
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-[#102D22]">
                Administrator Role
              </label>

              <input
                type="text"
                value={profile.role}
                disabled
                className={inputClass}
              />
            </div>
          </div>

          {editing && (
            <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
              <button
                type="button"
                onClick={() => {
                  const stored = localStorage.getItem(STORAGE_KEY);

                  setProfile(
                    stored
                      ? { ...defaultProfile, ...JSON.parse(stored) }
                      : defaultProfile
                  );

                  setEditing(false);
                  setSaved(false);
                }}
                className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-[#087F6C] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#087F6C]/20 transition hover:bg-[#065F52]"
              >
                <Save size={17} />
                Save Changes
              </button>
            </div>
          )}
        </form>

        {/* Account information */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-[#E8EEE9] bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-[#102D22]">
              Account Overview
            </h3>

            <div className="mt-6 space-y-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#087F6C]">
                  <ShieldCheck size={19} />
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Account Status
                  </p>
                  <p className="mt-1 text-sm font-bold text-green-600">
                    Active
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#F0F4FF] p-3 text-blue-600">
                  <LockKeyhole size={19} />
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Access Level
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#102D22]">
                    Full Administration
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#FFF6E9] p-3 text-orange-500">
                  <CalendarDays size={19} />
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Account Type
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#102D22]">
                    Super Admin
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Security card */}
          <div className="rounded-3xl border border-[#DCEBDD] bg-[#EAF5EF] p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#087F6C]">
              <ShieldCheck size={23} />
            </div>

            <h3 className="mt-4 text-base font-bold text-[#102D22]">
              Account Security
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#52645A]">
              Keep your administrator information accurate and protect your
              account credentials.
            </p>

            <p className="mt-4 text-xs font-semibold text-[#087F6C]">
              Your profile is managed locally in this frontend.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}