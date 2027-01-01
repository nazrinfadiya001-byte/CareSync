import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  X,
  Check,
  Trash2,
  Eye,
  Pencil,
  Layers3,
  FileText,
  Tag,
  CheckCircle2,
  Activity,
} from "lucide-react";

import AdminTable, {
  StatusBadge,
} from "../../components/admincomponent/AdminTable";

import {
  readAdminList,
  writeAdminList,
} from "../../components/superadmin/adminData";

const FIELDS = [
  { key: "name", label: "Category name" },
  { key: "description", label: "Description" },
  { key: "status", label: "Status", default: "Active" },
];

const INITIAL = {
  name: "",
  description: "",
  status: "Active",
};

const COLUMNS = [
  {
    key: "name",
    label: "Category",
  },
  {
    key: "description",
    label: "Description",
  },
  {
    key: "status",
    label: "Status",
    render: (value) => <StatusBadge status={value} />,
  },
];

export default function TreatmentCategories() {
  const [rows, setRows] = useState(() => {
    const saved = readAdminList("categories");
    return Array.isArray(saved) ? saved : [];
  });

  const [search, setSearch] = useState("");

  const [modal, setModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);

  const [form, setForm] = useState(INITIAL);

  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);

  const [errors, setErrors] = useState({});

  // ----------------------------------
  // LOAD AND SYNC DATA
  // ----------------------------------

  useEffect(() => {
    const refresh = () => {
      const saved = readAdminList("categories");
      setRows(Array.isArray(saved) ? saved : []);
    };

    refresh();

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

  // ----------------------------------
  // FILTER
  // ----------------------------------

  const filtered = useMemo(() => {
    return rows.filter((row) =>
      Object.values(row).some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    );
  }, [rows, search]);

  // ----------------------------------
  // STATISTICS
  // ----------------------------------

  const activeCount = rows.filter((row) =>
    [
      "Active",
      "Approved",
      "Published",
      "Successful",
      "Completed",
    ].includes(row.status)
  ).length;

  const pendingCount = rows.filter((row) =>
    ["Pending", "Requested"].includes(row.status)
  ).length;

  // ----------------------------------
  // PERSIST DATA
  // ----------------------------------

  const persist = (next) => {
    setRows(next);
    writeAdminList("categories", next);
  };

  // ----------------------------------
  // OPEN ADD MODAL
  // ----------------------------------

  const openAdd = () => {
    setEditing(null);
    setForm(INITIAL);
    setErrors({});
    setModal(true);
  };

  // ----------------------------------
  // OPEN EDIT MODAL
  // ----------------------------------

  const openEdit = (row) => {
    setEditing(row.id);

    setForm({
      name: row.name || "",
      description: row.description || "",
      status: row.status || "Active",
    });

    setErrors({});
    setModal(true);
  };

  // ----------------------------------
  // CLOSE MODAL
  // ----------------------------------

  const closeModal = () => {
    setModal(false);
    setEditing(null);
    setForm(INITIAL);
    setErrors({});
  };

  // ----------------------------------
  // FORM CHANGE
  // ----------------------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // ----------------------------------
  // VALIDATION
  // ----------------------------------

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Category name is required.";
    }

    if (!form.description.trim()) {
      newErrors.description = "Description is required.";
    }

    const duplicate = rows.some(
      (row) =>
        row.name?.trim().toLowerCase() ===
          form.name.trim().toLowerCase() &&
        row.id !== editing
    );

    if (duplicate) {
      newErrors.name = "This category already exists.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ----------------------------------
  // SAVE CATEGORY
  // ----------------------------------

  const save = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const categoryData = {
      name: form.name.trim(),
      description: form.description.trim(),
      status: form.status,
    };

    let next;

    if (editing !== null) {
      next = rows.map((row) =>
        row.id === editing
          ? {
              ...row,
              ...categoryData,
            }
          : row
      );
    } else {
      next = [
        {
          id: Date.now(),
          ...categoryData,
          createdAt: new Date().toISOString(),
        },
        ...rows,
      ];
    }

    persist(next);
    closeModal();
  };

  // ----------------------------------
  // DELETE
  // ----------------------------------

  const remove = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this category?"
      )
    ) {
      persist(rows.filter((row) => row.id !== id));
    }
  };

  // ----------------------------------
  // CHANGE STATUS
  // ----------------------------------

  const toggle = (row) => {
    const status =
      row.status === "Active" ||
      row.status === "Approved" ||
      row.status === "Published"
        ? "Inactive"
        : row.status === "Inactive"
          ? "Active"
          : "Approved";

    persist(
      rows.map((item) =>
        item.id === row.id
          ? { ...item, status }
          : item
      )
    );
  };

  // ----------------------------------
  // VIEW CATEGORY
  // ----------------------------------

  const openView = (row) => {
    setViewing(row);
    setViewModal(true);
  };

  // ----------------------------------
  // TABLE ACTIONS
  // ----------------------------------

  const actions = (row) => (
    <div className="flex items-center gap-2">

      <button
        title="View"
        onClick={() => openView(row)}
        className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
      >
        <Eye size={15} />
      </button>

      <button
        title="Edit"
        onClick={() => openEdit(row)}
        className="rounded-lg bg-[#EAF5EF] px-3 py-2 text-xs font-bold text-[#087F6C] transition hover:bg-[#D9EEE4]"
      >
        Edit
      </button>

      <button
        title="Change status"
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
          <div className="mb-2 text-xs text-gray-400">
            CareSync / Administration
          </div>

          <h2 className="text-2xl font-extrabold text-[#102D22]">
            Treatment Categories
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Create and maintain the treatment categories shown to patients.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-xl bg-[#087F6C] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#087F6C]/15 transition hover:bg-[#066B5B] active:scale-95"
        >
          <Plus size={18} />
          Add category
        </button>

      </div>

      {/* STATISTICS */}

      <div className="grid gap-4 sm:grid-cols-3">

        <StatCard
          title="Total records"
          value={rows.length}
          icon={<Layers3 size={19} />}
          color="dark"
        />

        <StatCard
          title="Active / approved"
          value={activeCount}
          icon={<CheckCircle2 size={19} />}
          color="green"
        />

        <StatCard
          title="Pending"
          value={pendingCount}
          icon={<Activity size={19} />}
          color="orange"
        />

      </div>

      {/* TABLE */}

      <AdminTable
        columns={COLUMNS}
        rows={filtered}
        search={search}
        onSearch={setSearch}
        actions={actions}
      />

      {/* =================================
          ADD / EDIT CATEGORY MODAL
      ================================= */}

      {modal && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#102D22]/55 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closeModal();
            }
          }}
        >

          <div className="my-auto w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl">

            {/* MODAL HEADER */}

            <div className="relative overflow-hidden bg-[#102D22] px-7 py-7">

              <div className="absolute -right-10 -top-16 h-44 w-44 rounded-full bg-[#C6F367]/10" />

              <div className="absolute -bottom-20 right-28 h-36 w-36 rounded-full bg-[#087F6C]/30" />

              <div className="relative flex items-center justify-between">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C6F367] text-[#102D22] shadow-lg">
                    <Layers3 size={23} />
                  </div>

                  <div>

                    <h3 className="text-xl font-extrabold text-white">
                      {editing !== null
                        ? "Edit Category"
                        : "Add Treatment Category"}
                    </h3>

                    <p className="mt-1 text-xs text-white/60">
                      {editing !== null
                        ? "Update your treatment category details."
                        : "Create a new treatment category."}
                    </p>

                  </div>

                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-xl bg-white/10 p-2 text-white transition hover:bg-white/20"
                >
                  <X size={19} />
                </button>

              </div>

            </div>

            {/* FORM */}

            <form onSubmit={save}>

              <div className="space-y-6 px-7 py-7">

                {/* CATEGORY NAME */}

                <div>

                  <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#102D22]">

                    <Tag
                      size={16}
                      className="text-[#087F6C]"
                    />

                    Category Name

                    <span className="text-red-500">*</span>

                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter category name"
                    className={`h-12 w-full rounded-xl border bg-[#FAFCFB] px-4 text-sm text-[#102D22] outline-none transition placeholder:text-gray-400 focus:bg-white focus:ring-4 focus:ring-[#087F6C]/10 ${
                      errors.name
                        ? "border-red-400"
                        : "border-gray-200 focus:border-[#087F6C]"
                    }`}
                  />

                  {errors.name && (
                    <p className="mt-2 text-xs text-red-500">
                      {errors.name}
                    </p>
                  )}

                  <p className="mt-2 text-xs text-gray-400">
                    Enter a unique treatment category name.
                  </p>

                </div>

                {/* DESCRIPTION */}

                <div>

                  <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#102D22]">

                    <FileText
                      size={16}
                      className="text-[#087F6C]"
                    />

                    Description

                    <span className="text-red-500">*</span>

                  </label>

                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Write a short description about this treatment category..."
                    className={`w-full resize-none rounded-xl border bg-[#FAFCFB] px-4 py-3 text-sm text-[#102D22] outline-none transition placeholder:text-gray-400 focus:bg-white focus:ring-4 focus:ring-[#087F6C]/10 ${
                      errors.description
                        ? "border-red-400"
                        : "border-gray-200 focus:border-[#087F6C]"
                    }`}
                  />

                  {errors.description && (
                    <p className="mt-2 text-xs text-red-500">
                      {errors.description}
                    </p>
                  )}

                </div>

                {/* STATUS */}

                <div>

                  <label className="mb-3 block text-sm font-bold text-[#102D22]">
                    Category Status
                  </label>

                  <div className="grid grid-cols-2 gap-3">

                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          status: "Active",
                        }))
                      }
                      className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition ${
                        form.status === "Active"
                          ? "border-[#087F6C] bg-[#EAF5EF] text-[#087F6C] ring-2 ring-[#087F6C]/10"
                          : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                      }`}
                    >

                      {form.status === "Active" && (
                        <CheckCircle2 size={17} />
                      )}

                      Active

                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          status: "Inactive",
                        }))
                      }
                      className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition ${
                        form.status === "Inactive"
                          ? "border-orange-400 bg-orange-50 text-orange-600 ring-2 ring-orange-100"
                          : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                      }`}
                    >

                      {form.status === "Inactive" && (
                        <CheckCircle2 size={17} />
                      )}

                      Inactive

                    </button>

                  </div>

                </div>

                {/* LIVE PREVIEW */}

                <div className="rounded-2xl border border-[#DCECE3] bg-[#F5FAF7] p-4">

                  <div className="mb-3 flex items-center gap-2">

                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#087F6C]/10 text-[#087F6C]">
                      <Eye size={16} />
                    </div>

                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#087F6C]">
                        Live Preview
                      </p>

                      <p className="mt-0.5 text-[11px] text-gray-400">
                        Preview how your category will appear.
                      </p>
                    </div>

                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-white p-4">

                    <div className="flex min-w-0 items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#087F6C]">
                        <Layers3 size={19} />
                      </div>

                      <div className="min-w-0">

                        <h4 className="truncate text-sm font-bold text-[#102D22]">
                          {form.name || "Category name"}
                        </h4>

                        <p className="mt-1 truncate text-xs text-gray-400">
                          {form.description ||
                            "Category description"}
                        </p>

                      </div>

                    </div>

                    <StatusBadge status={form.status} />

                  </div>

                </div>

              </div>

              {/* FOOTER */}

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 bg-[#FAFCFB] px-7 py-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#087F6C] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#087F6C]/20 transition hover:bg-[#066B5B] active:scale-95"
                >

                  <Check size={17} />

                  {editing !== null
                    ? "Update Category"
                    : "Save Category"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* =================================
          VIEW CATEGORY MODAL
      ================================= */}

      {viewModal && viewing && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#102D22]/50 p-4 backdrop-blur-sm">

          <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">

            <div className="flex items-center justify-between bg-[#102D22] px-6 py-6">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C6F367] text-[#102D22]">
                  <Eye size={21} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white">
                    Category Details
                  </h3>

                  <p className="mt-1 text-xs text-white/60">
                    Treatment category information
                  </p>
                </div>

              </div>

              <button
                onClick={() => setViewModal(false)}
                className="rounded-lg bg-white/10 p-2 text-white hover:bg-white/20"
              >
                <X size={18} />
              </button>

            </div>

            <div className="space-y-5 p-6">

              <DetailItem
                label="Category Name"
                value={viewing.name}
              />

              <DetailItem
                label="Description"
                value={viewing.description}
              />

              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                  Status
                </p>

                <StatusBadge status={viewing.status} />
              </div>

              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                  Category ID
                </p>

                <p className="text-sm font-semibold text-[#102D22]">
                  #{viewing.id}
                </p>
              </div>

            </div>

            <div className="flex justify-end gap-3 border-t border-gray-100 bg-[#FAFCFB] p-5">

              <button
                onClick={() => setViewModal(false)}
                className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-bold text-gray-600"
              >
                Close
              </button>

              <button
                onClick={() => {
                  setViewModal(false);
                  openEdit(viewing);
                }}
                className="flex items-center gap-2 rounded-xl bg-[#087F6C] px-5 py-3 text-sm font-bold text-white hover:bg-[#066B5B]"
              >
                <Pencil size={15} />
                Edit
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}


// ==================================
// STATISTICS CARD
// ==================================

function StatCard({ title, value, icon, color }) {
  const styles = {
    dark: {
      icon: "bg-[#EAF5EF] text-[#102D22]",
      number: "text-[#102D22]",
    },

    green: {
      icon: "bg-[#EAF5EF] text-[#087F6C]",
      number: "text-[#087F6C]",
    },

    orange: {
      icon: "bg-orange-50 text-orange-500",
      number: "text-orange-500",
    },
  };

  const selected = styles[color];

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">

      <div className="flex items-center justify-between">

        <p className="text-sm font-medium text-gray-400">
          {title}
        </p>

        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${selected.icon}`}>
          {icon}
        </div>

      </div>

      <h3 className={`mt-3 text-3xl font-extrabold ${selected.number}`}>
        {value}
      </h3>

    </div>
  );
}


// ==================================
// DETAIL ITEM
// ==================================

function DetailItem({ label, value }) {
  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
        {label}
      </p>

      <p className="text-sm font-semibold text-[#102D22]">
        {value || "Not provided"}
      </p>
    </div>
  );
}