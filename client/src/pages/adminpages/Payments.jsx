import { useMemo, useState } from "react";
import {
  IndianRupee,
  CheckCircle2,
  Clock3,
  XCircle,
  Eye,
  X,
  Receipt,
  CreditCard,
  UserRound,
  CalendarDays,
} from "lucide-react";

import AdminTable, {
  StatusBadge,
} from "../../components/admincomponent/AdminTable";

import { readAdminList } from "../../components/superadmin/adminData";

export default function Payments() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const rows = readAdminList("payments");

  const successful = rows.filter(r => r.status === "Successful").length;
  const pending = rows.filter(r => r.status === "Pending").length;
  const failed = rows.filter(r => r.status === "Failed").length;

  const filtered = useMemo(
    () =>
      rows.filter(r =>
        Object.values(r).some(v =>
          String(v).toLowerCase().includes(search.toLowerCase())
        )
      ),
    [rows, search]
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-[#102D22]">
          Payments
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Review transaction activity and payment statuses.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Successful", n: successful, icon: CheckCircle2 },
          { label: "Pending", n: pending, icon: Clock3 },
          { label: "Failed", n: failed, icon: XCircle },
        ].map(x => (
          <div key={x.label} className="rounded-2xl bg-white p-5 shadow-sm">
            <x.icon className="text-[#087F6C]" size={23} />
            <p className="mt-4 text-xs text-gray-400">
              {x.label} payments
            </p>
            <p className="mt-1 text-2xl font-extrabold text-[#102D22]">
              {x.n}
            </p>
          </div>
        ))}
      </div>

      {/* Payment Table */}
      <AdminTable
        columns={[
          { key: "id", label: "Transaction ID" },
          { key: "customer", label: "Customer" },
          { key: "purpose", label: "Purpose" },
          { key: "amount", label: "Amount" },
          { key: "date", label: "Date" },
          {
            key: "status",
            label: "Status",
            render: v => <StatusBadge status={v} />,
          },
          {
            key: "action",
            label: "Action",
            render: (_, row) => (
              <button
                onClick={() => setSelected(row)}
                className="rounded-lg bg-[#EAF5EF] p-2 text-[#087F6C] hover:bg-[#C6F367]"
                title="View Payment"
              >
                <Eye size={17} />
              </button>
            ),
          },
        ]}
        rows={filtered}
        search={search}
        onSearch={setSearch}
      />

      {/* Payment Details Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102D22]/60 p-4 backdrop-blur-sm">

          <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between bg-[#102D22] p-6 text-white">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#C6F367] p-3 text-[#102D22]">
                  <Receipt size={22} />
                </div>
                <div>
                  <h2 className="text-xl font-bold">
                    Payment Details
                  </h2>
                  <p className="mt-1 text-xs text-white/60">
                    Transaction information
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="rounded-lg p-2 hover:bg-white/10"
              >
                <X size={21} />
              </button>
            </div>

            <div className="max-h-[70vh] space-y-6 overflow-y-auto p-6">

              {/* Amount */}
              <div className="rounded-2xl bg-[#EAF5EF] p-6 text-center">
                <p className="text-sm text-gray-500">
                  Total Payment
                </p>

                <h2 className="mt-2 text-3xl font-extrabold text-[#087F6C]">
                  ₹{Number(selected.amount || 0).toLocaleString("en-IN")}
                </h2>

                <div className="mt-3">
                  <StatusBadge status={selected.status} />
                </div>
              </div>

              {/* Customer Details */}
              <div>
                <h3 className="mb-3 flex items-center gap-2 font-bold text-[#102D22]">
                  <UserRound size={18} className="text-[#087F6C]" />
                  Customer Information
                </h3>

                <div className="rounded-xl bg-[#F7FAF8] p-4">
                  <p className="text-xs text-gray-400">Customer Name</p>
                  <p className="mt-1 font-bold text-[#102D22]">
                    {selected.customer || "Not available"}
                  </p>
                  <p className="mt-2 text-sm text-gray-500">
                    {selected.email || "Email not available"}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    {selected.phone || "Phone not available"}
                  </p>
                </div>
              </div>

              {/* Transaction Details */}
              <div>
                <h3 className="mb-3 flex items-center gap-2 font-bold text-[#102D22]">
                  <CreditCard size={18} className="text-[#087F6C]" />
                  Transaction Information
                </h3>

                {[
                  ["Transaction ID", selected.id],
                  ["Purpose", selected.purpose],
                  ["Payment Method", selected.method],
                  ["Transaction Date", selected.date],
                  ["Payment Reference", selected.reference],
                  ["Appointment ID", selected.appointmentId],
                  ["Invoice Number", selected.invoice],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-3 border-b border-gray-100 py-3 text-sm"
                  >
                    <span className="text-gray-500">{label}</span>
                    <span className="break-all text-right font-semibold text-[#102D22]">
                      {value || "Not available"}
                    </span>
                  </div>
                ))}
              </div>

              {/* Close */}
              <button
                onClick={() => setSelected(null)}
                className="w-full rounded-xl bg-[#087F6C] py-3 font-bold text-white transition hover:bg-[#065F50]"
              >
                Close Details
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}