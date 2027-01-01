import { useEffect, useMemo, useState } from "react";

import {
  Plus,
  X,
  Check,
  Trash2,
  Eye,
  Pencil,
  Layers,
  Activity,
  ShieldCheck,
  FileText,
  Tag,
} from "lucide-react";

import AdminTable, {
  StatusBadge,
} from "../../components/admincomponent/AdminTable";

import {
  readAdminList,
  writeAdminList,
} from "../../components/superadmin/adminData";

// Specialization form fields
const INITIAL = {
  name: "",
  category: "",
  status: "Active",
};

// Table columns
const COLUMNS = [
  {
    key: "name",
    label: "Specialization",
  },
  {
    key: "category",
    label: "Treatment Category",
  },
  {
    key: "status",
    label: "Status",
    render: (value) => <StatusBadge status={value} />,
  },
];

const CATEGORIES = [
  "Allopathy",
  "Ayurveda",
  "Homeopathy",
  "Physiotherapy",
  "Naturopathy",
  "Nutritionist",
  "Dental",
  "Siddha",
  "Unani",
  "Counselling Psychology",
  "Mental Health",
];

export default function ManageSpecializations() {
  const [rows, setRows] = useState(
    () => readAdminList("specializations") || []
  );

  const [search, setSearch] = useState("");

  const [modal, setModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);

  const [form, setForm] = useState(INITIAL);
  const [editing, setEditing] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);

  // Refresh records
  useEffect(() => {
    const refresh = () => {
      setRows(readAdminList("specializations") || []);
    };

    window.addEventListener(
      "caresync-admin-update",
      refresh
    );

    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener(
        "caresync-admin-update",
        refresh
      );

      window.removeEventListener("storage", refresh);
    };
  }, []);

  // Filter records
  const filtered = useMemo(() => {
    return rows.filter((row) =>
      Object.values(row).some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    );
  }, [rows, search]);

  // Save records
  const persist = (next) => {
    setRows(next);
    writeAdminList("specializations", next);
  };

  // Open Add Modal
  const openAdd = () => {
    setEditing(null);
    setForm(INITIAL);
    setModal(true);
  };

  // Open Edit Modal
  const openEdit = (row) => {
    setEditing(row.id);

    setForm({
      name: row.name || "",
      category: row.category || "",
      status: row.status || "Active",
    });

    setModal(true);
  };

  // Open View Modal
  const openView = (row) => {
    setSelectedRow(row);
    setViewModal(true);
  };

  // Close form
  const closeForm = () => {
    setModal(false);
    setEditing(null);
    setForm(INITIAL);
  };

  // Save form
  const save = (e) => {
    e.preventDefault();

    const cleanForm = {
      name: form.name.trim(),
      category: form.category,
      status: form.status,
    };

    if (!cleanForm.name || !cleanForm.category) {
      return;
    }

    const duplicate = rows.some(
      (row) =>
        row.name.toLowerCase() ===
          cleanForm.name.toLowerCase() &&
        row.id !== editing
    );

    if (duplicate) {
      alert("This specialization already exists.");
      return;
    }

    let next;

    if (editing !== null) {
      next = rows.map((row) =>
        row.id === editing
          ? {
              ...row,
              ...cleanForm,
              updatedAt: new Date().toISOString(),
            }
          : row
      );
    } else {
      next = [
        {
          id: Date.now(),
          ...cleanForm,
          createdAt: new Date().toISOString(),
        },
        ...rows,
      ];
    }

    persist(next);
    closeForm();
  };

  // Delete specialization
  const remove = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this specialization?"
      )
    ) {
      persist(rows.filter((row) => row.id !== id));

      if (selectedRow?.id === id) {
        setViewModal(false);
        setSelectedRow(null);
      }
    }
  };

  // Change status
  const toggle = (row) => {
    const status =
      row.status === "Active" ? "Inactive" : "Active";

    const next = rows.map((item) =>
      item.id === row.id
        ? { ...item, status }
        : item
    );

    persist(next);

    if (selectedRow?.id === row.id) {
      setSelectedRow((prev) => ({
        ...prev,
        status,
      }));
    }
  };

  // Table actions
  const actions = (row) => (
    <div className="flex items-center gap-2">

      <button
        title="View"
        onClick={() => openView(row)}
        className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
      >
        <Eye size={16} />
      </button>

      <button
        title="Edit"
        onClick={() => openEdit(row)}
        className="rounded-lg bg-[#EAF5EF] px-3 py-2 text-xs font-bold text-[#087F6C] transition hover:bg-[#D8EEE3]"
      >
        Edit
      </button>

      <button
        title="Change Status"
        onClick={() => toggle(row)}
        className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700 transition hover:bg-amber-100"
      >
        Status
      </button>

      <button
        title="Delete"
        onClick={() => remove(row.id)}
        className="rounded-lg bg-red-50 p-2 text-red-500 transition hover:bg-red-100"
      >
        <Trash2 size={15} />
      </button>

    </div>
  );

  return (
    <div className="space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-wrap items-end justify-between gap-4">

        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#087F6C]">
            <Layers size={15} />
            Healthcare Management
          </div>

          <h2 className="text-2xl font-extrabold text-[#102D22] md:text-3xl">
            Manage Specializations
          </h2>

          <p className="mt-2 max-w-xl text-sm text-gray-500">
            Create, organize and manage healthcare specializations
            under their respective treatment categories.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-xl bg-[#087F6C] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#066B5B]"
        >
          <Plus size={18} />
          Add Specialization
        </button>

      </div>

      {/* STATISTICS */}
      <div className="grid gap-4 sm:grid-cols-3">

        <StatCard
          title="Total Specializations"
          value={rows.length}
          icon={<Layers size={21} />}
        />

        <StatCard
          title="Active Specializations"
          value={
            rows.filter((row) =>
              ["Active", "Approved", "Published"].includes(
                row.status
              )
            ).length
          }
          icon={<ShieldCheck size={21} />}
        />

        <StatCard
          title="Inactive Specializations"
          value={
            rows.filter(
              (row) => row.status === "Inactive"
            ).length
          }
          icon={<Activity size={21} />}
        />

      </div>

      {/* TABLE */}
      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm md:p-5">

        <div className="mb-5">
          <h3 className="text-lg font-bold text-[#102D22]">
            Specialization Records
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            View and manage all registered specializations.
          </p>
        </div>

        <AdminTable
          columns={COLUMNS}
          rows={filtered}
          search={search}
          onSearch={setSearch}
          actions={actions}
        />

      </div>

      {/* ================================================= */}
      {/* ADD / EDIT SPECIALIZATION MODAL */}
      {/* ================================================= */}

      {modal && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#102D22]/60 p-4 backdrop-blur-sm">

          <form
            onSubmit={save}
            className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
          >

            {/* FORM HEADER */}
            <div className="relative overflow-hidden bg-[#102D22] px-7 py-7">

              <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[#C6F367]/10" />

              <div className="relative flex items-center justify-between gap-4">

                <div className="flex items-center gap-4">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#C6F367] text-[#102D22]">
                    <Plus size={27} />
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-white md:text-2xl">
                      {editing !== null
                        ? "Edit Specialization"
                        : "Add Specialization"}
                    </h3>

                    <p className="mt-1 text-xs text-white/60 md:text-sm">
                      Manage healthcare specialization details.
                    </p>
                  </div>

                </div>

                <button
                  type="button"
                  onClick={closeForm}
                  className="shrink-0 rounded-xl bg-white/10 p-2.5 text-white transition hover:bg-white/20"
                >
                  <X size={20} />
                </button>

              </div>
            </div>

            {/* FORM BODY */}
            <div className="max-h-[65vh] space-y-6 overflow-y-auto p-6 md:p-7">

              {/* SECTION HEADING */}
              <div>
                <h4 className="text-base font-bold text-[#102D22]">
                  Specialization Information
                </h4>

                <p className="mt-1 text-xs text-gray-400">
                  Enter the basic details of this specialization.
                </p>
              </div>

              {/* SPECIALIZATION NAME */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#102D22]">
                  Specialization Name
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <div className="relative">

                  <Layers
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                  />

                  <input
                    type="text"
                    required
                    placeholder="Eg: Cardiology, Neurology, Dermatology"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-gray-200 bg-[#F8FAF9] py-3.5 pl-12 pr-4 text-sm text-[#102D22] outline-none transition placeholder:text-gray-400 focus:border-[#087F6C] focus:bg-white focus:ring-4 focus:ring-[#087F6C]/10"
                  />

                </div>

                <p className="mt-2 text-xs text-gray-400">
                  Enter the medical or healthcare specialization name.
                </p>
              </div>

              {/* TREATMENT CATEGORY */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#102D22]">
                  Treatment Category
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <div className="relative">

                  <Tag
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
                  />

                  <select
                    required
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    className="w-full appearance-none rounded-xl border border-gray-200 bg-[#F8FAF9] py-3.5 pl-12 pr-4 text-sm text-[#102D22] outline-none transition focus:border-[#087F6C] focus:bg-white focus:ring-4 focus:ring-[#087F6C]/10"
                  >
                    <option value="">
                      Select Treatment Category
                    </option>

                    {CATEGORIES.map((category) => (
                      <option
                        key={category}
                        value={category}
                      >
                        {category}
                      </option>
                    ))}
                  </select>

                </div>

                <p className="mt-2 text-xs text-gray-400">
                  Select the healthcare system this specialization belongs to.
                </p>
              </div>

              {/* STATUS */}
              <div>

                <label className="mb-3 block text-sm font-semibold text-[#102D22]">
                  Specialization Status
                </label>

                <div className="grid grid-cols-2 gap-3">

                  {/* ACTIVE */}
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        status: "Active",
                      }))
                    }
                    className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                      form.status === "Active"
                        ? "border-[#087F6C] bg-[#EAF5EF] ring-2 ring-[#087F6C]/10"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >

                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        form.status === "Active"
                          ? "bg-[#087F6C] text-white"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      <Check size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[#102D22]">
                        Active
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Available
                      </p>
                    </div>

                  </button>

                  {/* INACTIVE */}
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        status: "Inactive",
                      }))
                    }
                    className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                      form.status === "Inactive"
                        ? "border-red-400 bg-red-50 ring-2 ring-red-100"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >

                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        form.status === "Inactive"
                          ? "bg-red-500 text-white"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      <X size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[#102D22]">
                        Inactive
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Unavailable
                      </p>
                    </div>

                  </button>

                </div>

              </div>

              {/* LIVE PREVIEW */}
              <div className="rounded-2xl border border-[#DCEDE3] bg-[#F5FAF6] p-5">

                <div className="mb-4 flex items-center gap-2">
                  <Eye size={16} className="text-[#087F6C]" />

                  <p className="text-xs font-bold uppercase tracking-wider text-[#087F6C]">
                    Specialization Preview
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">

                  <div>
                    <h5 className="font-bold text-[#102D22]">
                      {form.name || "Specialization Name"}
                    </h5>

                    <p className="mt-1 text-xs text-gray-500">
                      {form.category || "Treatment Category"}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                      form.status === "Active"
                        ? "bg-[#DDF5E5] text-[#087F6C]"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {form.status}
                  </span>

                </div>
              </div>

            </div>

            {/* FORM FOOTER */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 bg-[#FAFCFA] px-6 py-5 md:px-7">

              <p className="text-xs text-gray-400">
                <span className="text-red-500">*</span> Required fields
              </p>

              <div className="flex gap-3">

                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#087F6C] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#066B5B]"
                >
                  <Check size={17} />

                  {editing !== null
                    ? "Update Specialization"
                    : "Save Specialization"}
                </button>

              </div>

            </div>

          </form>
        </div>
      )}

      {/* ================================================= */}
      {/* VIEW SPECIALIZATION MODAL */}
      {/* ================================================= */}

      {viewModal && selectedRow && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#102D22]/60 p-4 backdrop-blur-sm">

          <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">

            {/* VIEW HEADER */}
            <div className="relative overflow-hidden bg-[#102D22] px-6 py-7">

              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#C6F367]/10" />

              <div className="relative flex items-center justify-between">

                <div>
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#C6F367] text-[#102D22]">
                    <Layers size={23} />
                  </div>

                  <h3 className="text-xl font-extrabold text-white">
                    Specialization Details
                  </h3>

                  <p className="mt-1 text-xs text-white/60">
                    Complete specialization information
                  </p>
                </div>

                <button
                  onClick={() => {
                    setViewModal(false);
                    setSelectedRow(null);
                  }}
                  className="rounded-xl bg-white/10 p-2 text-white transition hover:bg-white/20"
                >
                  <X size={20} />
                </button>

              </div>
            </div>

            {/* VIEW BODY */}
            <div className="space-y-4 p-6">

              <div className="rounded-2xl border border-[#EAF5EF] bg-[#F7FBF8] p-5">

                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Specialization Name
                </p>

                <h4 className="mt-2 text-xl font-extrabold text-[#102D22]">
                  {selectedRow.name}
                </h4>

              </div>

              <DetailItem
                icon={<Tag size={19} />}
                label="Treatment Category"
                value={selectedRow.category}
              />

              <DetailItem
                icon={<FileText size={19} />}
                label="Specialization ID"
                value={selectedRow.id}
              />

              <div className="rounded-xl border border-gray-100 p-4">

                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Current Status
                </p>

                <StatusBadge status={selectedRow.status} />

              </div>

              {selectedRow.createdAt && (
                <DetailItem
                  icon={<Activity size={19} />}
                  label="Created Date"
                  value={new Date(
                    selectedRow.createdAt
                  ).toLocaleDateString()}
                />
              )}

              {/* VIEW FOOTER */}
              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  onClick={() => {
                    setViewModal(false);
                    openEdit(selectedRow);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#EAF5EF] px-5 py-3 text-sm font-bold text-[#087F6C] transition hover:bg-[#D8EEE3]"
                >
                  <Pencil size={16} />
                  Edit
                </button>

                <button
                  onClick={() => {
                    setViewModal(false);
                    setSelectedRow(null);
                  }}
                  className="rounded-xl bg-[#087F6C] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#066B5B]"
                >
                  Close
                </button>

              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}


// ============================================
// STATISTICS CARD
// ============================================

function StatCard({ title, value, icon }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-xs font-medium text-gray-400">
            {title}
          </p>

          <p className="mt-2 text-2xl font-extrabold text-[#102D22]">
            {value}
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#087F6C]">
          {icon}
        </div>

      </div>
    </div>
  );
}


// ============================================
// DETAILS ROW
// ============================================

function DetailItem({ icon, label, value }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-gray-100 p-4">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#087F6C]">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs font-semibold text-gray-400">
          {label}
        </p>

        <p className="mt-1 break-words text-sm font-bold text-[#102D22]">
          {value || "Not provided"}
        </p>
      </div>

    </div>
  );
}