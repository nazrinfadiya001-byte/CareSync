import { Search } from "lucide-react";
export function StatusBadge({ status }) {
  const value = String(status || "Unknown").toLowerCase();
  const tone = value.includes("approve") || value.includes("active") || value.includes("success") || value.includes("complete") || value.includes("published")
    ? "bg-emerald-50 text-emerald-700" : value.includes("pending") || value.includes("request")
    ? "bg-amber-50 text-amber-700" : value.includes("failed") || value.includes("reject") || value.includes("inactive") || value.includes("cancel")
    ? "bg-red-50 text-red-600" : "bg-gray-100 text-gray-600";
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ${tone}`}>{status || "Unknown"}</span>;
}
export default function AdminTable({ columns, rows, search, onSearch, empty = "No records found", actions }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E8EEE9] bg-white">
      {onSearch && <div className="border-b border-gray-100 p-4"><label className="flex max-w-sm items-center gap-2 rounded-xl border border-gray-200 px-3 py-2.5 text-gray-400"><Search size={16} /><input value={search} onChange={(e) => onSearch(e.target.value)} placeholder="Search records..." className="w-full text-sm text-[#102D22] outline-none" /></label></div>}
      <div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left"><thead className="bg-[#F8FAF8]"><tr>{columns.map((c) => <th key={c.key} className="px-5 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">{c.label}</th>)}{actions && <th className="px-5 py-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">Actions</th>}</tr></thead><tbody className="divide-y divide-gray-100">{rows.length ? rows.map((row, i) => <tr key={row.id ?? i} className="hover:bg-[#FBFDFC]">{columns.map((c) => <td key={c.key} className="px-5 py-4 text-sm text-[#42534A]">{c.render ? c.render(row[c.key], row) : row[c.key] ?? "—"}</td>)}{actions && <td className="px-5 py-4">{actions(row)}</td>}</tr>) : <tr><td colSpan={columns.length + (actions ? 1 : 0)} className="px-5 py-12 text-center text-sm text-gray-400">{empty}</td></tr>}</tbody></table></div>
      <div className="border-t border-gray-100 px-5 py-3 text-xs text-gray-400">{rows.length} record(s)</div>
    </div>
  );
}
