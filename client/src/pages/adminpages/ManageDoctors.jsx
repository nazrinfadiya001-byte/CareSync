import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  X,
  UserRound,
  Mail,
  Phone,
  Lock,
  EyeOff,
  Stethoscope,
  MapPin,
  GraduationCap,
  IndianRupee,
  BriefcaseMedical,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";

import AdminTable, {
  StatusBadge,
} from "../../components/admincomponent/AdminTable";

import {
  readAdminList,
  writeAdminList,
} from "../../components/superadmin/adminData";

const EMPTY_FORM = {
  name: "",
  username: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  gender: "",
  dob: "",
  address: "",
  category: "",
  specialty: "",
  registerNumber: "",
  experience: "",
  qualification: "",
  consultationFee: "",
  about: "",
  status: "Pending",
  profileImage: "",
};

const SPECIALTIES = [
  "Cardiology",
  "Neurology",
  "Dermatology",
  "Orthopedics",
  "Pediatrics",
  "Gynecology",
  "Psychiatry",
  "General Medicine",
  "ENT",
  "Dentistry",
  "Ophthalmology",
  "Other",
];

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

export default function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showView, setShowView] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [error, setError] = useState("");

  const loadDoctors = () => {
    setDoctors(readAdminList("doctors") || []);
  };

  useEffect(() => {
    loadDoctors();

    window.addEventListener("caresync-admin-update", loadDoctors);

    return () => {
      window.removeEventListener(
        "caresync-admin-update",
        loadDoctors
      );
    };
  }, []);

  const filteredDoctors = useMemo(() => {
    const query = search.toLowerCase();

    return doctors.filter((doctor) =>
      [
        doctor.name,
        doctor.username,
        doctor.email,
        doctor.phone,
        doctor.specialty,
        doctor.category,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(query)
        )
    );
  }, [doctors, search]);

  const approvedCount = doctors.filter((doctor) =>
    ["approved", "active"].includes(
      String(doctor.status).toLowerCase()
    )
  ).length;

  const pendingCount = doctors.filter(
    (doctor) =>
      String(doctor.status).toLowerCase() === "pending"
  ).length;

  const updateField = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setShowModal(true);
  };

  const openEditModal = (doctor) => {
    setEditingId(doctor.id);

    setForm({
      ...EMPTY_FORM,
      ...doctor,
      password: "",
      confirmPassword: "",
    });

    setError("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.name.trim() ||
      !form.username.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.specialty.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(form.phone.trim())) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    const usernameExists = doctors.some(
      (doctor) =>
        String(doctor.username || "").toLowerCase() ===
          form.username.trim().toLowerCase() &&
        String(doctor.id) !== String(editingId)
    );

    if (usernameExists) {
      setError("This username is already registered.");
      return;
    }

    const emailExists = doctors.some(
      (doctor) =>
        String(doctor.email || "").toLowerCase() ===
          form.email.trim().toLowerCase() &&
        String(doctor.id) !== String(editingId)
    );

    if (emailExists) {
      setError("This email address is already registered.");
      return;
    }

    if (!editingId && !form.password) {
      setError("Please enter a password.");
      return;
    }

    if (form.password || form.confirmPassword) {
      if (form.password.length < 8) {
        setError("Password must contain at least 8 characters.");
        return;
      }

      if (form.password !== form.confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    const existingDoctor = doctors.find(
      (doctor) => String(doctor.id) === String(editingId)
    );

    const doctorData = {
      ...form,
      id: editingId || Date.now(),
      name: form.name.trim(),
      username: form.username.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      experience: Number(form.experience) || 0,
      consultationFee: Number(form.consultationFee) || 0,
      password: form.password || existingDoctor?.password || "",
      confirmPassword: undefined,
      updatedAt: new Date().toISOString(),
      createdAt:
        existingDoctor?.createdAt || new Date().toISOString(),
    };

    // Demo only: do not use plaintext passwords in production.
    const updatedDoctors = editingId
      ? doctors.map((doctor) =>
          String(doctor.id) === String(editingId)
            ? doctorData
            : doctor
        )
      : [
          {
            ...doctorData,
            status: "Pending",
          },
          ...doctors,
        ];

    writeAdminList("doctors", updatedDoctors);

    setDoctors(updatedDoctors);
    closeModal();
  };

  const deleteDoctor = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this doctor?"
    );

    if (!confirmDelete) return;

    const updatedDoctors = doctors.filter(
      (doctor) => String(doctor.id) !== String(id)
    );

    writeAdminList("doctors", updatedDoctors);
    setDoctors(updatedDoctors);
  };

  const changeStatus = (doctor, status) => {
    const updatedDoctors = doctors.map((item) =>
      String(item.id) === String(doctor.id)
        ? { ...item, status }
        : item
    );

    writeAdminList("doctors", updatedDoctors);
    setDoctors(updatedDoctors);
  };

  const openView = (doctor) => {
    setSelectedDoctor(doctor);
    setShowView(true);
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#102D22] outline-none transition placeholder:text-gray-400 focus:border-[#087F6C] focus:ring-2 focus:ring-[#087F6C]/10";

  const labelClass =
    "text-sm font-semibold text-[#102D22]";

  return (
    <div className="min-h-screen bg-[#F5F8F6] p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-semibold text-[#087F6C]">
            Super Admin / Management
          </p>

          <h1 className="text-2xl font-bold text-[#102D22] sm:text-3xl">
            Manage Doctors
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage doctor profiles and login accounts.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#087F6C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#065F50]"
        >
          <Plus size={18} />
          Add Doctor
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Doctors</p>
              <h2 className="mt-2 text-3xl font-bold text-[#102D22]">
                {doctors.length}
              </h2>
            </div>

            <div className="rounded-xl bg-[#EAF5EF] p-3 text-[#087F6C]">
              <Stethoscope size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Approved Doctors</p>
              <h2 className="mt-2 text-3xl font-bold text-[#087F6C]">
                {approvedCount}
              </h2>
            </div>

            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <CheckCircle2 size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending Doctors</p>
              <h2 className="mt-2 text-3xl font-bold text-amber-600">
                {pendingCount}
              </h2>
            </div>

            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <RefreshCw size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="mb-5 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
        <div className="relative max-w-md">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search doctors, username, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-[#087F6C]"
          />
        </div>
      </div>

      {/* Doctor table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <div>
            <h2 className="font-bold text-[#102D22]">
              Doctor List
            </h2>
            <p className="mt-1 text-xs text-gray-400">
              {filteredDoctors.length} doctors found
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-[#F8FBF9]">
              <tr className="text-xs uppercase tracking-wide text-gray-400">
                <th className="px-5 py-4">Doctor</th>
                <th className="px-5 py-4">Username</th>
                <th className="px-5 py-4">Contact</th>
                <th className="px-5 py-4">Specialization</th>
                <th className="px-5 py-4">Experience</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredDoctors.map((doctor) => (
                <tr
                  key={doctor.id}
                  className="border-t border-gray-50 hover:bg-[#F8FBF9]"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {doctor.profileImage ? (
                        <img
                          src={doctor.profileImage}
                          alt={doctor.name}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF5EF] text-sm font-bold text-[#087F6C]">
                          {getInitials(doctor.name)}
                        </div>
                      )}

                      <div>
                        <p className="text-sm font-semibold text-[#102D22]">
                          {doctor.name}
                        </p>
                        <p className="text-xs text-gray-400">
                          {doctor.registerNumber || "No registration number"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-[#087F6C]">
                    {doctor.username || "—"}
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-[#102D22]">
                      {doctor.email}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {doctor.phone}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {doctor.specialty || doctor.category || "—"}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {doctor.experience || 0} Years
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={doctor.status} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openView(doctor)}
                        title="View"
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        onClick={() => openEditModal(doctor)}
                        title="Edit"
                        className="rounded-lg bg-[#EAF5EF] p-2 text-[#087F6C] hover:bg-[#D8EFE3]"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => deleteDoctor(doctor.id)}
                        title="Delete"
                        className="rounded-lg bg-red-50 p-2 text-red-500 hover:bg-red-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredDoctors.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="py-12 text-center text-sm text-gray-400"
                  >
                    No doctors found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Doctor Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102D22]/50 p-3 backdrop-blur-sm sm:p-5">
          <div className="flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* Modal header */}
            <div className="flex items-center justify-between bg-[#102D22] px-6 py-5 text-white">
              <div>
                <h2 className="text-xl font-bold">
                  {editingId ? "Edit Doctor" : "Add New Doctor"}
                </h2>

                <p className="mt-1 text-xs text-white/60">
                  Enter doctor profile and login information.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="overflow-y-auto p-5 sm:p-7"
            >
              {/* Personal information */}
              <div className="mb-6">
                <h3 className="mb-4 flex items-center gap-2 font-bold text-[#102D22]">
                  <UserRound size={18} className="text-[#087F6C]" />
                  Personal Information
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Doctor Name *
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={updateField}
                      placeholder="Enter full name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={updateField}
                      placeholder="doctor@example.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Phone Number *
                    </label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={updateField}
                      maxLength={10}
                      placeholder="10 digit phone number"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Gender
                    </label>
                    <select
                      name="gender"
                      value={form.gender}
                      onChange={updateField}
                      className={inputClass}
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      name="dob"
                      value={form.dob}
                      onChange={updateField}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Profile Image URL
                    </label>
                    <input
                      name="profileImage"
                      value={form.profileImage}
                      onChange={updateField}
                      placeholder="Enter image URL"
                      className={inputClass}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Address
                    </label>
                    <textarea
                      name="address"
                      value={form.address}
                      onChange={updateField}
                      rows={2}
                      placeholder="Enter complete address"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* Login credentials */}
              <div className="mb-6 rounded-2xl border border-[#D7EBDD] bg-[#F4FAF5] p-5">

                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-xl bg-[#087F6C] p-2.5 text-white">
                    <Lock size={19} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#102D22]">
                      Doctor Login Credentials
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Create login details for the doctor account.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Username *
                    </label>

                    <div className="relative">
                      <UserRound
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        name="username"
                        value={form.username}
                        onChange={updateField}
                        placeholder="Create username"
                        autoComplete="off"
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Password {!editingId && "*"}
                    </label>

                    <div className="relative">
                      <Lock
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={form.password}
                        onChange={updateField}
                        placeholder={
                          editingId
                            ? "Enter new password"
                            : "Create password"
                        }
                        autoComplete="new-password"
                        className={`${inputClass} pl-11 pr-11`}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword(!showPassword)
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                      >
                        {showPassword ? (
                          <EyeOff size={17} />
                        ) : (
                          <Eye size={17} />
                        )}
                      </button>
                    </div>

                    <p className="mt-1 text-xs text-gray-400">
                      Minimum 8 characters.
                    </p>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Confirm Password {!editingId && "*"}
                    </label>

                    <div className="relative">
                      <Lock
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type={
                          showConfirmPassword ? "text" : "password"
                        }
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={updateField}
                        placeholder="Confirm password"
                        autoComplete="new-password"
                        className={`${inputClass} pl-11 pr-11`}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(
                            !showConfirmPassword
                          )
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={17} />
                        ) : (
                          <Eye size={17} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {editingId && (
                  <p className="mt-3 text-xs text-gray-500">
                    Leave both password fields empty to keep the
                    existing password.
                  </p>
                )}
              </div>

              {/* Professional information */}
              <div className="mb-6">
                <h3 className="mb-4 flex items-center gap-2 font-bold text-[#102D22]">
                  <BriefcaseMedical
                    size={18}
                    className="text-[#087F6C]"
                  />
                  Professional Information
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Specialization *
                    </label>

                    <select
                      name="specialty"
                      value={form.specialty}
                      onChange={updateField}
                      className={inputClass}
                    >
                      <option value="">Select Specialization</option>

                      {SPECIALTIES.map((specialty) => (
                        <option key={specialty} value={specialty}>
                          {specialty}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Category
                    </label>

                    <input
                      name="category"
                      value={form.category}
                      onChange={updateField}
                      placeholder="Enter category"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Registration Number
                    </label>

                    <input
                      name="registerNumber"
                      value={form.registerNumber}
                      onChange={updateField}
                      placeholder="Medical registration number"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Experience (Years)
                    </label>

                    <input
                      type="number"
                      min="0"
                      name="experience"
                      value={form.experience}
                      onChange={updateField}
                      placeholder="Years of experience"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Qualification
                    </label>

                    <input
                      name="qualification"
                      value={form.qualification}
                      onChange={updateField}
                      placeholder="MBBS, MD, etc."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Consultation Fee (₹)
                    </label>

                    <input
                      type="number"
                      min="0"
                      name="consultationFee"
                      value={form.consultationFee}
                      onChange={updateField}
                      placeholder="Enter fee"
                      className={inputClass}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      About Doctor
                    </label>

                    <textarea
                      name="about"
                      value={form.about}
                      onChange={updateField}
                      rows={3}
                      placeholder="Write about the doctor's experience and expertise..."
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* Status */}
              <div className="mb-5">
                <label className={labelClass}>
                  Doctor Status
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={updateField}
                  className={inputClass}
                >
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              {/* Error */}
              {error && (
                <div className="mb-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  {error}
                </div>
              )}

              {/* Buttons */}
              <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#087F6C] px-7 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#065F50]"
                >
                  {editingId ? "Update Doctor" : "Create Doctor Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Doctor View Modal */}
      {showView && selectedDoctor && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#102D22]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            <div className="flex items-center justify-between bg-[#102D22] p-5 text-white">
              <h2 className="font-bold">Doctor Details</h2>

              <button
                onClick={() => setShowView(false)}
                className="rounded-lg p-2 hover:bg-white/10"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6 flex items-center gap-4">
                {selectedDoctor.profileImage ? (
                  <img
                    src={selectedDoctor.profileImage}
                    alt={selectedDoctor.name}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF5EF] text-xl font-bold text-[#087F6C]">
                    {getInitials(selectedDoctor.name)}
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-bold text-[#102D22]">
                    {selectedDoctor.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {selectedDoctor.specialty}
                  </p>
                  <div className="mt-2">
                    <StatusBadge status={selectedDoctor.status} />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  ["Username", selectedDoctor.username],
                  ["Email", selectedDoctor.email],
                  ["Phone", selectedDoctor.phone],
                  ["Gender", selectedDoctor.gender],
                  ["Date of Birth", selectedDoctor.dob],
                  ["Address", selectedDoctor.address],
                  ["Registration Number", selectedDoctor.registerNumber],
                  ["Qualification", selectedDoctor.qualification],
                  ["Experience", `${selectedDoctor.experience || 0} Years`],
                  [
                    "Consultation Fee",
                    `₹${selectedDoctor.consultationFee || 0}`,
                  ],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-col justify-between gap-1 border-b border-gray-100 pb-3 sm:flex-row"
                  >
                    <span className="text-sm text-gray-400">
                      {label}
                    </span>

                    <span className="text-sm font-semibold text-[#102D22]">
                      {value || "—"}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <label className="text-sm font-semibold text-[#102D22]">
                  Account Actions
                </label>

                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedDoctor.status !== "Approved" && (
                    <button
                      onClick={() => {
                        changeStatus(selectedDoctor, "Approved");
                        setSelectedDoctor({
                          ...selectedDoctor,
                          status: "Approved",
                        });
                      }}
                      className="rounded-lg bg-green-50 px-4 py-2 text-sm font-semibold text-green-700"
                    >
                      Approve Doctor
                    </button>
                  )}

                  {selectedDoctor.status !== "Inactive" && (
                    <button
                      onClick={() => {
                        changeStatus(selectedDoctor, "Inactive");
                        setSelectedDoctor({
                          ...selectedDoctor,
                          status: "Inactive",
                        });
                      }}
                      className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600"
                    >
                      Deactivate
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}