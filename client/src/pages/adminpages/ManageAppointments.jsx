import { useEffect, useMemo, useState } from "react";
import { Plus, X, Check, Trash2, Eye } from "lucide-react";
import AdminTable, { StatusBadge } from "../../components/admincomponent/AdminTable";
import { readAdminList, writeAdminList } from "../../components/superadmin/adminData";

const FIELDS = [{"key": "patientName", "label": "Patient name"}, {"key": "doctorName", "label": "Doctor name"}, {"key": "date", "label": "Date", "type": "date"}, {"key": "time", "label": "Time"}, {"key": "status", "label": "Status", "default": "Requested"}];
const INITIAL = { patientName: "", doctorName: "", date: "", time: "", status: "Requested" };
const COLUMNS = [
 {key:"patientName",label:"Patient"},{key:"doctorName",label:"Doctor"},{key:"date",label:"Date"},{key:"time",label:"Time"},{key:"status",label:"Status",render:(v)=><StatusBadge status={v}/>}
];

export default function ManageAppointments() {
  const [rows,setRows] = useState(()=>readAdminList("appointments"));
  const [search,setSearch] = useState("");
  const [modal,setModal] = useState(false);
  const [form,setForm] = useState(INITIAL);
  const [editing,setEditing] = useState(null);
  useEffect(()=>{ const refresh=()=>setRows(readAdminList("appointments")); window.addEventListener("caresync-admin-update",refresh); return()=>window.removeEventListener("caresync-admin-update",refresh); },[]);
  const filtered = useMemo(()=>rows.filter(r=>Object.values(r).some(v=>String(v??"").toLowerCase().includes(search.toLowerCase()))),[rows,search]);
  const persist=(next)=>{setRows(next);writeAdminList("appointments",next);};
  const openAdd=()=>{setEditing(null);setForm(INITIAL);setModal(true);};
  const openEdit=(row)=>{setEditing(row.id);setForm(Object.fromEntries(FIELDS.map(f=>[f.key,row[f.key]??""])));setModal(true);};
  const save=(e)=>{e.preventDefault();const next=editing!==null?rows.map(r=>r.id===editing?{...r,...form}:r):[{id:Date.now(),...form},...rows];persist(next);setModal(false);};
  const remove=(id)=>{if(window.confirm("Delete this record?"))persist(rows.filter(r=>r.id!==id));};
  const toggle=(row)=>{const status=row.status==="Active"||row.status==="Approved"||row.status==="Published"?"Inactive":(row.status==="Inactive"?"Active":"Approved");persist(rows.map(r=>r.id===row.id?{...r,status}:r));};
  const actions=(row)=><div className="flex items-center gap-2"><button title="Edit" onClick={()=>openEdit(row)} className="rounded-lg bg-[#EAF5EF] px-3 py-2 text-xs font-bold text-[#087F6C]">Edit</button><button title="Change status" onClick={()=>toggle(row)} className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700">Status</button><button title="Delete" onClick={()=>remove(row.id)} className="rounded-lg bg-red-50 p-2 text-red-500"><Trash2 size={15}/></button></div>;
  return <div className="space-y-6">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-2xl font-extrabold text-[#102D22]">Manage Appointments</h2><p className="mt-2 text-sm text-gray-500">Monitor appointment requests and review appointment status across the platform.</p></div><button onClick={openAdd} className="inline-flex items-center gap-2 rounded-xl bg-[#087F6C] px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#066B5B]"><Plus size={17}/>Add appointment</button></div>
    <div className="grid gap-4 sm:grid-cols-3"><div className="rounded-2xl bg-white p-5"><p className="text-xs text-gray-400">Total records</p><p className="mt-2 text-2xl font-extrabold text-[#102D22]">{rows.length}</p></div><div className="rounded-2xl bg-white p-5"><p className="text-xs text-gray-400">Active / approved</p><p className="mt-2 text-2xl font-extrabold text-[#087F6C]">{rows.filter(r=>["Active","Approved","Published","Successful","Completed"].includes(r.status)).length}</p></div><div className="rounded-2xl bg-white p-5"><p className="text-xs text-gray-400">Pending</p><p className="mt-2 text-2xl font-extrabold text-amber-600">{rows.filter(r=>["Pending","Requested"].includes(r.status)).length}</p></div></div>
    <AdminTable columns={COLUMNS} rows={filtered} search={search} onSearch={setSearch} actions={actions}/>
    {modal&&<div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#102D22]/50 p-4"><form onSubmit={save} className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"><div className="mb-5 flex items-center justify-between"><div><h3 className="text-xl font-extrabold text-[#102D22]">{editing!==null?"Edit record":"Add record"}</h3><p className="mt-1 text-xs text-gray-400">Changes are saved in this browser for the frontend demo.</p></div><button type="button" onClick={()=>setModal(false)} className="rounded-lg p-2 hover:bg-gray-100"><X size={19}/></button></div><div className="grid gap-4 sm:grid-cols-2">{FIELDS.map(f=><label key={f.key} className="text-xs font-bold text-gray-500">{f.label}<input required={f.required!==false} type={f.type||"text"} value={form[f.key]??""} onChange={e=>setForm(prev=>({...prev,[f.key]:e.target.value}))} className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 text-sm font-normal text-[#102D22] outline-none focus:border-[#087F6C]"/></label>)}</div><div className="mt-6 flex justify-end gap-3"><button type="button" onClick={()=>setModal(false)} className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600">Cancel</button><button className="rounded-xl bg-[#087F6C] px-5 py-3 text-sm font-bold text-white"><Check size={16} className="mr-1 inline"/>Save</button></div></form></div>}
  </div>;
}
