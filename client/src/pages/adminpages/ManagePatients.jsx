import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  X,
  Users,
  UserCheck,
  UserX,
  Phone,
  Mail,
  CalendarDays,
  MapPin,
  HeartPulse,
  ShieldCheck,
  UserRound,
  Lock,
  EyeOff,
  Activity,
  Droplets,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import {
  readAdminList,
  writeAdminList,
} from "../../components/superadmin/adminData";

const STORAGE_KEY = "patients";

const emptyForm = {
  name: "",
  username: "",
  email: "",
  phone: "",
  gender: "",
  dob: "",
  bloodGroup: "",
  address: "",
  height: "",
  weight: "",
  medicalConditions: "",
  allergies: "",
  emergencyName: "",
  emergencyPhone: "",
  status: "Active",
};

export default function ManagePatients() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const loadPatients = () => {
      const saved = readAdminList(STORAGE_KEY);
      setPatients(Array.isArray(saved) ? saved : []);
    };

    loadPatients();

    window.addEventListener("caresync-admin-update", loadPatients);
    window.addEventListener("storage", loadPatients);

    return () => {
      window.removeEventListener("caresync-admin-update", loadPatients);
      window.removeEventListener("storage", loadPatients);
    };
  }, []);

  const savePatients = (updated) => {
    setPatients(updated);
    writeAdminList(STORAGE_KEY, updated);
  };

  const filteredPatients = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return patients;

    return patients.filter((patient) =>
      [
        patient.name,
        patient.username,
        patient.email,
        patient.phone,
        patient.patientId,
      ]
        .join(" ")
        .toLowerCase()
        .includes(value)
    );
  }, [patients, search]);

  const activeCount = patients.filter(
    (patient) => patient.status === "Active"
  ).length;

  const inactiveCount = patients.filter(
    (patient) => patient.status === "Inactive"
  ).length;

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Full name is required.";
    if (!form.username.trim()) {
      newErrors.username = "Username is required.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\+?[0-9\s()-]{7,15}$/.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid phone number.";
    }

    if (!form.gender) newErrors.gender = "Select gender.";
    if (!form.dob) newErrors.dob = "Date of birth is required.";

    const duplicateEmail = patients.some(
      (patient) =>
        patient.email?.toLowerCase() === form.email.trim().toLowerCase() &&
        patient.id !== editingId
    );

    if (duplicateEmail) {
      newErrors.email = "This email is already registered.";
    }

    const duplicateUsername = patients.some(
      (patient) =>
        patient.username?.toLowerCase() ===
          form.username.trim().toLowerCase() &&
        patient.id !== editingId
    );

    if (duplicateUsername) {
      newErrors.username = "This username is already taken.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
    setShowForm(true);
  };

  const openEditForm = (patient) => {
    setEditingId(patient.id);

    setForm({
      ...emptyForm,
      ...patient,
    });

    setErrors({});
    setShowDetails(false);
    setShowForm(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    if (editingId) {
      const updated = patients.map((patient) =>
        patient.id === editingId
          ? {
              ...patient,
              ...form,
              name: form.name.trim(),
              username: form.username.trim(),
              email: form.email.trim(),
              phone: form.phone.trim(),
              updatedAt: new Date().toISOString(),
            }
          : patient
      );

      savePatients(updated);
      setNotice("Patient details updated successfully.");
    } else {
      const newPatient = {
        id: `patient_${Date.now()}`,
        patientId: `PAT-${String(Date.now()).slice(-6)}`,
        ...form,
        name: form.name.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        registrationDate: new Date().toISOString(),
        status: form.status || "Active",
      };

      savePatients([newPatient, ...patients]);
      setNotice("New patient added successfully.");
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);

    setTimeout(() => setNotice(""), 3000);
  };

  const deletePatient = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this patient?"
    );

    if (!confirmed) return;

    savePatients(patients.filter((patient) => patient.id !== id));
    setNotice("Patient deleted successfully.");

    setTimeout(() => setNotice(""), 3000);
  };

  const toggleStatus = (patient) => {
    const updated = patients.map((item) =>
      item.id === patient.id
        ? {
            ...item,
            status: item.status === "Active" ? "Inactive" : "Active",
          }
        : item
    );

    savePatients(updated);
  };

  const openPatientDetails = (patient) => {
    setSelectedPatient(patient);
    setShowDetails(true);
  };

  const calculateAge = (dob) => {
    if (!dob) return "—";

    const birthDate = new Date(dob);
    if (Number.isNaN(birthDate.getTime())) return "—";

    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age >= 0 ? `${age} years` : "—";
  };

  const inputClass =
    "w-full rounded-xl border border-[#DCE8E1] bg-white px-4 py-3 text-sm text-[#102D22] outline-none transition placeholder:text-gray-400 focus:border-[#087F6C] focus:ring-4 focus:ring-[#087F6C]/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#263E32]";

  const SectionHeading = ({ icon: Icon, title, description }) => (
    <div className="mb-5 flex items-center gap-3 border-b border-[#E7EEE9] pb-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#087F6C]">
        <Icon size={19} />
      </div>

      <div>
        <h3 className="font-bold text-[#102D22]">{title}</h3>
        <p className="mt-0.5 text-xs text-gray-500">{description}</p>
      </div>
    </div>
  );

  const Field = ({
    label,
    name,
    type = "text",
    placeholder,
    options,
    required = false,
  }) => (
    <div>
      <label className={labelClass}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {options ? (
        <select
          name={name}
          value={form[name] || ""}
          onChange={updateField}
          className={inputClass}
        >
          <option value="">Select {label}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          value={form[name] || ""}
          onChange={updateField}
          placeholder={placeholder}
          className={inputClass}
        />
      )}

      {errors[name] && (
        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
          <AlertCircle size={13} />
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F8F6] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#087F6C]">
              <Users size={17} />
              SUPER ADMIN / PATIENTS
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-[#102D22] sm:text-3xl">
              Manage Patients
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage patient profiles, personal details and account status.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#087F6C] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#087F6C]/20 transition hover:bg-[#065F50]"
          >
            <Plus size={19} />
            Add Patient
          </button>
        </div>

        {/* Notification */}
        {notice && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
            <CheckCircle2 size={18} />
            {notice}
          </div>
        )}

        {/* Statistics */}
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[
            {
              title: "Total Patients",
              value: patients.length,
              icon: Users,
              color: "bg-[#EAF5EF] text-[#087F6C]",
            },
            {
              title: "Active Patients",
              value: activeCount,
              icon: UserCheck,
              color: "bg-[#F0F9D9] text-[#638D18]",
            },
            {
              title: "Inactive Patients",
              value: inactiveCount,
              icon: UserX,
              color: "bg-orange-50 text-orange-600",
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-[#E6EEE8] bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {stat.title}
                    </p>

                    <h2 className="mt-2 text-3xl font-extrabold text-[#102D22]">
                      {stat.value}
                    </h2>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.color}`}
                  >
                    <Icon size={23} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Patient Table */}
        <div className="overflow-hidden rounded-2xl border border-[#E5ECE7] bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-[#EDF1EE] p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-[#102D22]">
                Patient Directory
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                View and manage all registered patients.
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search patients..."
                className="w-full rounded-xl border border-[#DCE8E1] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#087F6C] focus:ring-4 focus:ring-[#087F6C]/10"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#F7FAF8]">
                <tr className="text-xs uppercase tracking-wider text-gray-500">
                  <th className="px-5 py-4 font-bold">Patient</th>
                  <th className="px-5 py-4 font-bold">Patient ID</th>
                  <th className="px-5 py-4 font-bold">Contact</th>
                  <th className="px-5 py-4 font-bold">Gender</th>
                  <th className="px-5 py-4 font-bold">Age</th>
                  <th className="px-5 py-4 font-bold">Status</th>
                  <th className="px-5 py-4 text-center font-bold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#EDF1EE]">
                {filteredPatients.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-5 py-14 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF5EF] text-[#087F6C]">
                        <Users size={25} />
                      </div>

                      <h3 className="mt-4 font-bold text-[#102D22]">
                        No patients found
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        Add a patient or try another search.
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredPatients.map((patient) => (
                    <tr
                      key={patient.id}
                      className="transition hover:bg-[#FAFCFA]"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF5EF] font-bold text-[#087F6C]">
                            {patient.name?.charAt(0)?.toUpperCase() || "P"}
                          </div>

                          <div>
                            <p className="font-bold text-[#102D22]">
                              {patient.name}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              @{patient.username || "patient"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-[#087F6C]">
                        {patient.patientId || "—"}
                      </td>

                      <td className="px-5 py-4">
                        <p className="flex items-center gap-2 text-sm text-[#33483B]">
                          <Mail size={14} className="text-gray-400" />
                          {patient.email}
                        </p>

                        <p className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                          <Phone size={13} />
                          {patient.phone}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {patient.gender || "—"}
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {calculateAge(patient.dob)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                            patient.status === "Active"
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          {patient.status || "Active"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            title="View patient"
                            onClick={() => openPatientDetails(patient)}
                            className="rounded-lg bg-[#EAF5EF] p-2 text-[#087F6C] transition hover:bg-[#D8EEE2]"
                          >
                            <Eye size={16} />
                          </button>

                          <button
                            title="Edit patient"
                            onClick={() => openEditForm(patient)}
                            className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            title={
                              patient.status === "Active"
                                ? "Deactivate patient"
                                : "Activate patient"
                            }
                            onClick={() => toggleStatus(patient)}
                            className="rounded-lg bg-orange-50 p-2 text-orange-600 transition hover:bg-orange-100"
                          >
                            <ShieldCheck size={16} />
                          </button>

                          <button
                            title="Delete patient"
                            onClick={() => deletePatient(patient.id)}
                            className="rounded-lg bg-red-50 p-2 text-red-500 transition hover:bg-red-100"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#EDF1EE] px-5 py-4 text-xs text-gray-500">
            Showing {filteredPatients.length} of {patients.length} patients
          </div>
        </div>
      </div>

      {/* ADD / EDIT PATIENT MODAL */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102D22]/60 p-3 backdrop-blur-sm">
          <div className="flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#102D22] px-5 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C6F367] text-[#102D22]">
                  <UserRound size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-white">
                    {editingId ? "Edit Patient" : "Add New Patient"}
                  </h2>

                  <p className="mt-1 text-xs text-white/60">
                    Enter patient information below.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <X size={21} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="overflow-y-auto p-5 sm:p-7"
            >
              {/* Personal Information */}
              <section className="mb-8">
                <SectionHeading
                  icon={UserRound}
                  title="Personal Information"
                  description="Basic patient profile and contact details"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field
                    label="Full Name"
                    name="name"
                    placeholder="Enter full name"
                    required
                  />

                  <Field
                    label="Username"
                    name="username"
                    placeholder="Enter username"
                    required
                  />

                  <Field
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="patient@example.com"
                    required
                  />

                  <Field
                    label="Phone Number"
                    name="phone"
                    placeholder="Enter phone number"
                    required
                  />

                  <Field
                    label="Gender"
                    name="gender"
                    options={["Male", "Female", "Other"]}
                    required
                  />

                  <Field
                    label="Date of Birth"
                    name="dob"
                    type="date"
                    required
                  />

                  <Field
                    label="Blood Group"
                    name="bloodGroup"
                    options={[
                      "A+",
                      "A-",
                      "B+",
                      "B-",
                      "AB+",
                      "AB-",
                      "O+",
                      "O-",
                    ]}
                  />

                  <Field
                    label="Account Status"
                    name="status"
                    options={["Active", "Inactive"]}
                  />

                  <div className="sm:col-span-2">
                    <label className={labelClass}>Address</label>

                    <textarea
                      name="address"
                      value={form.address}
                      onChange={updateField}
                      rows="3"
                      placeholder="Enter complete address"
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>

              {/* Medical Information */}
              <section className="mb-8">
                <SectionHeading
                  icon={HeartPulse}
                  title="Medical Information"
                  description="Patient health information and medical history"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field
                    label="Height"
                    name="height"
                    placeholder="Example: 165 cm"
                  />

                  <Field
                    label="Weight"
                    name="weight"
                    placeholder="Example: 60 kg"
                  />

                  <div>
                    <label className={labelClass}>
                      Existing Medical Conditions
                    </label>

                    <textarea
                      name="medicalConditions"
                      value={form.medicalConditions}
                      onChange={updateField}
                      rows="3"
                      placeholder="Enter medical conditions"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Allergies</label>

                    <textarea
                      name="allergies"
                      value={form.allergies}
                      onChange={updateField}
                      rows="3"
                      placeholder="Enter known allergies"
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>

              {/* Emergency Contact */}
              <section className="mb-8">
                <SectionHeading
                  icon={Phone}
                  title="Emergency Contact"
                  description="Contact details in case of an emergency"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field
                    label="Emergency Contact Name"
                    name="emergencyName"
                    placeholder="Enter contact name"
                  />

                  <Field
                    label="Emergency Contact Number"
                    name="emergencyPhone"
                    placeholder="Enter contact number"
                  />
                </div>
              </section>

              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-800">
                <strong>Security note:</strong> This demo stores patient
                information in browser localStorage. Do not store real patient
                medical records or passwords this way. Use a secure backend,
                access controls and appropriate data protection before
                deploying with real patient information.
              </div>

              {/* Buttons */}
              <div className="mt-7 flex flex-col-reverse justify-end gap-3 border-t border-[#E8EEE9] pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-[#DCE8E1] px-6 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#087F6C] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#087F6C]/20 transition hover:bg-[#065F50]"
                >
                  <CheckCircle2 size={17} />
                  {editingId ? "Update Patient" : "Save Patient"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW PATIENT DETAILS MODAL */}
      {showDetails && selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102D22]/60 p-3 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="relative overflow-hidden bg-[#102D22] p-6 sm:p-8">
              <button
                onClick={() => setShowDetails(false)}
                className="absolute right-5 top-5 rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C6F367] text-2xl font-extrabold text-[#102D22]">
                  {selectedPatient.name?.charAt(0)?.toUpperCase() || "P"}
                </div>

                <div>
                  <h2 className="text-xl font-bold text-white">
                    {selectedPatient.name}
                  </h2>

                  <p className="mt-1 text-sm text-white/60">
                    {selectedPatient.patientId || "Patient"}
                  </p>

                  <span className="mt-2 inline-block rounded-full bg-[#C6F367] px-3 py-1 text-xs font-bold text-[#102D22]">
                    {selectedPatient.status || "Active"}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-7 p-6 sm:p-8">
              <div>
                <h3 className="mb-4 flex items-center gap-2 font-bold text-[#102D22]">
                  <UserRound size={18} className="text-[#087F6C]" />
                  Personal Details
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    ["Username", selectedPatient.username],
                    ["Email", selectedPatient.email],
                    ["Phone", selectedPatient.phone],
                    ["Gender", selectedPatient.gender],
                    ["Date of Birth", selectedPatient.dob],
                    ["Age", calculateAge(selectedPatient.dob)],
                    ["Blood Group", selectedPatient.bloodGroup],
                    ["Address", selectedPatient.address],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-xl bg-[#F7FAF8] p-4"
                    >
                      <p className="text-xs font-medium text-gray-500">
                        {label}
                      </p>

                      <p className="mt-1 break-words text-sm font-semibold text-[#102D22]">
                        {value || "Not provided"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-4 flex items-center gap-2 font-bold text-[#102D22]">
                  <Activity size={18} className="text-[#087F6C]" />
                  Medical Details
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    ["Height", selectedPatient.height],
                    ["Weight", selectedPatient.weight],
                    [
                      "Medical Conditions",
                      selectedPatient.medicalConditions,
                    ],
                    ["Allergies", selectedPatient.allergies],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-xl bg-[#F7FAF8] p-4"
                    >
                      <p className="text-xs font-medium text-gray-500">
                        {label}
                      </p>

                      <p className="mt-1 break-words text-sm font-semibold text-[#102D22]">
                        {value || "Not provided"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-4 flex items-center gap-2 font-bold text-[#102D22]">
                  <Phone size={18} className="text-[#087F6C]" />
                  Emergency Contact
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#F7FAF8] p-4">
                    <p className="text-xs text-gray-500">Contact Name</p>
                    <p className="mt-1 text-sm font-semibold text-[#102D22]">
                      {selectedPatient.emergencyName || "Not provided"}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F7FAF8] p-4">
                    <p className="text-xs text-gray-500">Contact Number</p>
                    <p className="mt-1 text-sm font-semibold text-[#102D22]">
                      {selectedPatient.emergencyPhone || "Not provided"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end border-t border-[#E8EEE9] pt-5">
                <button
                  onClick={() => openEditForm(selectedPatient)}
                  className="flex items-center gap-2 rounded-xl bg-[#087F6C] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#065F50]"
                >
                  <Pencil size={16} />
                  Edit Patient
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}