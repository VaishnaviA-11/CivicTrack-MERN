import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, UploadCloud, CheckCircle2 } from "lucide-react";
import api from "../services/api";
const categories = ["Roads", "Water", "Electricity", "Garbage", "Drainage", "Other"];

export default function ReportIssue() {
  const [form, setForm] = useState({ title: "", category: "", location: "", description: "" });
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState(null);
  const navigate = useNavigate();
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => body.append(key, value));
    if (image) body.append("image", image);
    try {
      const { data } = await api.post("/complaints", body);
      setCreated(data.complaint);
    } catch (err) { setError(err.response?.data?.message || "Could not submit report"); }
    finally { setBusy(false); }
  }
  if (created) return <div className="success-wrap"><div className="success-card"><span className="success-icon"><CheckCircle2 size={30}/></span><div className="eyebrow centered">REPORT SUBMITTED</div><h1>Thank you for speaking up.</h1><p>Your report has been saved. Keep this tracking ID to refer to your submission.</p><div className="tracking-box"><small>YOUR TRACKING ID</small><strong>{created.trackingId}</strong></div><button className="button button-primary button-full" onClick={() => navigate("/dashboard")}>Go to my dashboard</button></div></div>;
  return <div className="narrow-page"><button className="back-link" onClick={() => navigate("/dashboard")}><ArrowLeft size={16}/> Back to dashboard</button><div className="form-page-heading"><div className="eyebrow">COMMUNITY REPORT</div><h1>Tell us what needs attention.</h1><p>Share a few details so the issue can be reviewed and tracked.</p></div>
    {error && <div className="alert alert-error">{error}</div>}
    <form className="panel form-panel" onSubmit={submit}>
      <label>Issue title<input name="title" value={form.title} onChange={change} placeholder="e.g. Streetlight not working" required maxLength="100"/></label>
      <div className="form-two"><label>Category<select name="category" value={form.category} onChange={change} required><option value="">Select category</option>{categories.map(c => <option key={c}>{c}</option>)}</select></label><label>Location<input name="location" value={form.location} onChange={change} placeholder="Area or nearby landmark" required maxLength="160"/></label></div>
      <label>Description<textarea name="description" value={form.description} onChange={change} placeholder="Describe what happened and where it can be found…" required maxLength="1500" rows="5"/></label>
      <label className="upload-label">Photo <span className="optional">Optional · JPG, PNG or WEBP · max 3 MB</span><span className="upload-box"><UploadCloud size={22}/><b>{image ? image.name : "Choose an image to upload"}</b><small>Attach a photo that helps explain the issue.</small><input type="file" accept="image/jpeg,image/png,image/webp" onChange={e => setImage(e.target.files?.[0] || null)}/></span></label>
      <div className="form-actions"><button type="button" className="button button-outline" onClick={() => navigate("/dashboard")}>Cancel</button><button className="button button-primary" disabled={busy}>{busy ? "Submitting…" : "Submit report"}</button></div>
    </form>
  </div>;
}
