import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, FileText, Clock3, CheckCircle2, Search, ArrowUpRight } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Status({ value }) {
  const cls = value === "Resolved" ? "status-resolved" : value === "In Progress" ? "status-progress" : "status-pending";
  return <span className={`status ${cls}`}>{value}</span>;
}
export default function CitizenDashboard() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  useEffect(() => { api.get("/complaints/my").then(({ data }) => setComplaints(data.complaints)).catch(e => setError(e.response?.data?.message || "Could not load reports")); }, []);
  const counts = { total: complaints.length, pending: complaints.filter(c => c.status === "Pending").length, progress: complaints.filter(c => c.status === "In Progress").length, resolved: complaints.filter(c => c.status === "Resolved").length };
  const filtered = complaints.filter(c => `${c.title} ${c.trackingId} ${c.category}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="page dashboard-page">
    <div className="page-heading"><div><div className="eyebrow">CITIZEN WORKSPACE</div><h1>Good to see you, {user?.name?.split(" ")[0]}.</h1><p>Here is the latest activity on the reports you submitted.</p></div><Link className="button button-primary" to="/report"><Plus size={17}/> New report</Link></div>
    {error && <div className="alert alert-error">{error}</div>}
    <div className="stats-grid">
      <Stat icon={<FileText/>} label="Total reports" value={counts.total} tone="purple"/>
      <Stat icon={<Clock3/>} label="Pending" value={counts.pending} tone="orange"/>
      <Stat icon={<ArrowUpRight/>} label="In progress" value={counts.progress} tone="blue"/>
      <Stat icon={<CheckCircle2/>} label="Resolved" value={counts.resolved} tone="green"/>
    </div>
    <section className="panel">
      <div className="panel-heading"><div><h2>Your reports</h2><p>Review and track the issues you have submitted.</p></div><div className="search-box"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search reports"/></div></div>
      {filtered.length ? <div className="table-wrap"><table><thead><tr><th>Issue</th><th>Tracking ID</th><th>Category</th><th>Date</th><th>Status</th><th></th></tr></thead><tbody>{filtered.map(c => <tr key={c._id}><td><b>{c.title}</b><small>{c.location}</small></td><td className="mono">{c.trackingId}</td><td>{c.category}</td><td>{new Date(c.createdAt).toLocaleDateString()}</td><td><Status value={c.status}/></td><td>{c.resolutionNote && <span title={c.resolutionNote} className="note-indicator">Note available</span>}</td></tr>)}</tbody></table></div> : <div className="empty-state"><div className="empty-icon"><FileText/></div><h3>{query ? "No matching reports" : "No reports yet"}</h3><p>{query ? "Try a different search term." : "Your submitted reports will appear here."}</p>{!query && <Link className="button button-primary" to="/report">Submit your first report</Link>}</div>}
    </section>
  </div>;
}
function Stat({ icon, label, value, tone }) { return <div className="stat-card"><span className={`stat-icon ${tone}`}>{icon}</span><div><small>{label}</small><strong>{value}</strong></div></div>; }
