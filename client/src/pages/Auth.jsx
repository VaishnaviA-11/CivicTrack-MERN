import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Activity, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      const user = isRegister ? await register(form) : await login(form.email, form.password);
      navigate(user.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) { setError(err.response?.data?.message || "Unable to continue. Check your connection and try again."); }
    finally { setBusy(false); }
  }
  return <div className="auth-wrap"><div className="auth-card">
    <div className="auth-logo"><span className="brand-mark"><Activity size={20}/></span></div>
    <div className="eyebrow centered">{isRegister ? "JOIN YOUR COMMUNITY" : "WELCOME BACK"}</div>
    <h1>{isRegister ? "Create your account" : "Sign in to CivicTrack"}</h1>
    <p className="muted centered">{isRegister ? "Start reporting and tracking local issues." : "Continue to your CivicTrack workspace."}</p>
    {error && <div className="alert alert-error">{error}</div>}
    <form onSubmit={submit} className="form-stack">
      {isRegister && <label>Full name<input name="name" value={form.name} onChange={change} placeholder="Enter your name" required maxLength="80"/></label>}
      <label>Email address<input type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com" required/></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={change} placeholder="At least 8 characters" required minLength="8"/></label>
      <button className="button button-primary button-full" disabled={busy}>{busy ? "Please wait…" : isRegister ? "Create account" : "Sign in"} <ArrowRight size={16}/></button>
    </form>
    <p className="auth-switch">{isRegister ? "Already have an account?" : "New to CivicTrack?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link></p>
  </div></div>;
}
