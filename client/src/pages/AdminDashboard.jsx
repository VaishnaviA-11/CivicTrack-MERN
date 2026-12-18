import { useEffect, useState } from "react";
import { Search, FileText, Clock3, CheckCircle2, RefreshCw, X } from "lucide-react";
import api from "../services/api";

function Status({ value }) {
  const cls = value === "Resolved" ? "status-resolved" : value === "In Progress" ? "status-progress" : "status-pending";
  return <span className={`status ${cls}`}>{value}</span>;
}
export default function AdminDashboard() {
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0 });
  const [complaints, setComplaints] = useState([]);
  const [filters, setFilters] = useState({ q: "", status: "", category: "" });
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState("Pending");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  async function load() {
    try {
      const [s, c] = await Promise.all([api.get("/admin/dashboard"), api.get("/admin/complaints", { params: filters })]);
      setStats(s.data.stats); setComplaints(c.data.complaints); setError("");
    } catch (e) { setError(e.response?.data?.message || "Could not load admin data"); }
  }
  useEffect(() => { load(); }, [filters.q, filters.status, filters.category]);
  function openEdit(c) { setSelected(c); setStatus(c.status); setNote(c.resolutionNote || ""); setMessage(""); }
  async function save() {
    try {
      await api.patch(`/admin/complaints/${selected._id}/status`, { status, resolutionNote: note });
      setSelected(null); setMessage("Complaint updated successfully."); load();
    } catch (e) { setError(e.response?.data?.message || "Could not update complaint"); }
  }
  return <div className="page dashboard-page">
    <div className="page-heading"><div><div className="eyebrow">ADMINISTRATION</div><h1>Complaint management</h1><p>Review incoming reports and keep their progress up to date.</p></div><button className="button button-outline" onClick={load}><RefreshCw size={16}/> Refresh</button></div>
    {error && <div className="alert alert-error">{error}</div>}{message && <div className="alert alert-success">{message}</div>}
    <div className="stats-grid">
      <Stat icon={<FileText/>} label="Total reports" value={stats.total} tone="purple"/>
      <Stat icon={<Clock3/>} label="Pending" value={stats.pending} tone="orange"/>
      <Stat icon={<RefreshCw/>} label="In progress" value={stats.inProgress} tone="blue"/>
      <Stat icon={<CheckCircle2/>} label="Resolved" value={stats.resolved} tone="green"/>
    </div>
    <section className="panel">
      <div className="panel-heading"><div><h2>All reports</h2><p>Search, filter and update submitted complaints.</p></div><div className="filter-row"><div className="search-box"><Search size={16}/><input placeholder="Search title, location or ID" value={filters.q} onChange={e => setFilters({ ...filters, q: e.target.value })}/></div><select value={filters.status} onChange={e => setFilters({ ...filters, status: e.target.value })}><option value="">All statuses</option><option>Pending</option><option>In Progress</option><option>Resolved</option></select><select value={filters.category} onChange={e => setFilters({ ...filters, category: e.target.value })}><option value="">All categories</option>{["Roads","Water","Electricity","Garbage","Drainage","Other"].map(x => <option key={x}>{x}</option>)}</select></div></div>
      {complaints.length ? <div className="table-wrap"><table><thead><tr><th>Issue</th><th>Citizen</th><th>Tracking ID</th><th>Category</th><th>Status</th><th>Action</th></tr></thead><tbody>{complaints.map(c => <tr key={c._id}><td><b>{c.title}</b><small>{c.location}</small></td><td>{c.user?.name || "—"}<small>{c.user?.email}</small></td><td className="mono">{c.trackingId}</td><td>{c.category}</td><td><Status value={c.status}/></td><td><button className="text-button" onClick={() => openEdit(c)}>Manage</button></td></tr>)}</tbody></table></div> : <div className="empty-state"><div className="empty-icon"><FileText/></div><h3>No reports found</h3><p>New citizen submissions will appear here.</p></div>}
    </section>
    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="modal-card" onClick={e => e.stopPropagation()}><div className="modal-heading"><div><div className="eyebrow">UPDATE REPORT</div><h2>{selected.title}</h2><small className="mono">{selected.trackingId}</small></div><button className="icon-button" onClick={() => setSelected(null)}><X/></button></div><div className="modal-body"><p><b>Location:</b> {selected.location}</p><p><b>Description:</b> {selected.description}</p>{selected.imageUrl && <img className="complaint-photo" src={`http://localhost:5000${selected.imageUrl}`} alt="Complaint attachment"/>}<label>Status<select value={status} onChange={e => setStatus(e.target.value)}><option>Pending</option><option>In Progress</option><option>Resolved</option></select></label><label>Resolution note<textarea rows="4" maxLength="1000" value={note} onChange={e => setNote(e.target.value)} placeholder="Add an update for the citizen…"/></label></div><div className="form-actions"><button className="button button-outline" onClick={() => setSelected(null)}>Cancel</button><button className="button button-primary" onClick={save}>Save update</button></div></div></div>}
  </div>;
}
function Stat({ icon, label, value, tone }) { return <div className="stat-card"><span className={`stat-icon ${tone}`}>{icon}</span><div><small>{label}</small><strong>{value}</strong></div></div>; }
