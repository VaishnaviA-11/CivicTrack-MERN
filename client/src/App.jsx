import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import CitizenDashboard from "./pages/CitizenDashboard";
import ReportIssue from "./pages/ReportIssue";
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  return <Layout><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<Auth mode="login"/>}/>
    <Route path="/register" element={<Auth mode="register"/>}/>
    <Route path="/dashboard" element={<ProtectedRoute role="citizen"><CitizenDashboard/></ProtectedRoute>}/>
    <Route path="/report" element={<ProtectedRoute role="citizen"><ReportIssue/></ProtectedRoute>}/>
    <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard/></ProtectedRoute>}/>
    <Route path="*" element={<div className="center-page"><h2>Page not found</h2><a href="/">Return home</a></div>}/>
  </Routes></Layout>;
}
