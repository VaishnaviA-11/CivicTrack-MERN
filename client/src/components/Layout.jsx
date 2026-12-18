import { Link, NavLink, useNavigate } from "react-router-dom";
import { Activity, LogOut, PlusCircle, LayoutDashboard, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function signOut() { logout(); navigate("/"); }
  return <div className="app-shell">
    <header className="topbar">
      <Link to="/" className="brand"><span className="brand-mark"><Activity size={20}/></span><span>Civic<span className="brand-accent">Track</span></span></Link>
      <nav>
        {user ? <>
          {user.role === "admin" ? <NavLink to="/admin"><ShieldCheck size={16}/> Admin</NavLink> : <>
            <NavLink to="/dashboard"><LayoutDashboard size={16}/> Dashboard</NavLink>
            <NavLink to="/report"><PlusCircle size={16}/> Report issue</NavLink>
          </>}
          <span className="nav-user">{user.name}</span>
          <button className="button button-quiet button-small" onClick={signOut}><LogOut size={15}/> Sign out</button>
        </> : <><Link to="/login" className="nav-link">Log in</Link><Link to="/register" className="button button-primary button-small">Get started</Link></>}
      </nav>
    </header>
    <main>{children}</main>
    <footer className="footer">CivicTrack <span>•</span> A public issue reporting prototype</footer>
  </div>;
}
