
import { Link } from "react-router-dom";
import { useState } from "react";
import api from "../services/api";
import {
  ArrowRight,
  ClipboardList,
  MapPin,
  ShieldCheck,
  Activity
} from "lucide-react";

export default function Home() {
  const [trackingId, setTrackingId] = useState("");
  const [complaint, setComplaint] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e) => {
    e.preventDefault();

    if (!trackingId.trim()) {
      setError("Please enter a tracking ID.");
      setComplaint(null);
      return;
    }

    try {
      setLoading(true);
      setError("");
      setComplaint(null);

      const response = await api.get(
        `/complaints/track/${encodeURIComponent(trackingId.trim())}`
      );

      setComplaint(response.data.complaint);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to track complaint.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pulse-dot" />
            A BETTER WAY TO REPORT LOCAL ISSUES
          </div>

          <h1>
            Small issues deserve attention. <span>Real solutions start here.</span>
          </h1>

          <p className="hero-text">
            CivicTrack makes it easier to report problems in your neighborhood,
            check their progress and stay informed until they are resolved.
          </p>

          <div className="hero-actions">
            <Link className="button button-primary" to="/register">
              Report an Issue <ArrowRight size={17} />
            </Link>
            <Link className="button button-outline" to="/login">
              Login
            </Link>
          </div>

          <div className="hero-note">
            <ShieldCheck size={16} />
            Submit concerns easily. Track updates. Stay informed.
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-top">
            <span className="window-dots">● ● ●</span>
            <span>CivicTrack dashboard</span>
            <span className="live-pill">● ISSUE TRACKING</span>
          </div>

          <div className="visual-stat-grid">
            <div className="visual-stat">
              <span>Issue categories</span>
              <strong>06</strong>
              <small>Available reporting categories</small>
            </div>

            <div className="visual-stat">
              <span>Complaint tracking</span>
              <strong className="green-text">24/7</strong>
              <small>Check status anytime</small>
            </div>
          </div>

          <div className="visual-list-title">Common issues reported</div>

          <div className="visual-row">
            <span className="issue-icon orange">⌁</span>
            <div>
              <b>Damaged road</b>
              <small>Roads · Potholes and road damage</small>
            </div>
            <span className="status status-progress">In Progress</span>
          </div>

          <div className="visual-row">
            <span className="issue-icon blue">◉</span>
            <div>
              <b>Streetlight outage</b>
              <small>Electricity · Lighting issues</small>
            </div>
            <span className="status status-pending">Pending</span>
          </div>

          <div className="visual-row">
            <span className="issue-icon green">♧</span>
            <div>
              <b>Uncollected waste</b>
              <small>Garbage · Waste collection</small>
            </div>
            <span className="status status-resolved">Resolved</span>
          </div>

          <div className="visual-foot">
            <Activity size={15} />
            A simple platform for reporting neighborhood issues
          </div>
        </div>
      </section>

      <section className="tracking-section">
        <div className="section-heading">
          <span className="eyebrow">PUBLIC TRACKING</span>
          <h2>Track your complaint</h2>
          <p>Enter your tracking ID to check the latest complaint status.</p>
        </div>

        <form className="tracking-form" onSubmit={handleTrack}>
          <input
            type="text"
            placeholder="Enter your tracking ID (e.g. CT-2026-558C78)"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
          />

          <button
            className="button button-primary"
            type="submit"
            disabled={loading}
          >
            {loading ? "Checking..." : "Track Complaint"}
          </button>
        </form>

        {error && <p className="tracking-error">{error}</p>}

        {complaint && (
          <div className="tracking-result">
            <h3>{complaint.title}</h3>
            <p><strong>Tracking ID:</strong> {complaint.trackingId}</p>
            <p><strong>Category:</strong> {complaint.category}</p>
            <p><strong>Location:</strong> {complaint.location}</p>
            <p><strong>Description:</strong> {complaint.description}</p>
            <p>
              <strong>Status:</strong>{" "}
              <span className={
                complaint.status === "Resolved"
                  ? "status status-resolved"
                  : complaint.status === "In Progress"
                  ? "status status-progress"
                  : "status status-pending"
              }>
                {complaint.status}
              </span>
            </p>

            {complaint.resolutionNote && (
              <p>
                <strong>Resolution note:</strong> {complaint.resolutionNote}
              </p>
            )}
          </div>
        )}
      </section>

      <section className="section-block">
        <div className="section-heading">
          <span className="eyebrow">THE PROCESS</span>
          <h2>Getting an issue addressed is simple</h2>
          <p>
            Submit a complaint, follow its progress and stay updated through each stage.
          </p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-icon"><ClipboardList /></span>
            <h3>Report a local issue</h3>
            <p>
              Select the relevant category, explain the problem, mention its
              location and attach a photo to help describe the issue.
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon"><Activity /></span>
            <h3>Keep track of progress</h3>
            <p>
              Receive a unique tracking ID and use it to check the latest
              updates on your submitted complaint.
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon"><ShieldCheck /></span>
            <h3>Handle complaints efficiently</h3>
            <p>
              Administrators can review reports, update complaint statuses
              and add notes when an issue is resolved.
            </p>
          </article>
        </div>
      </section>

      <section className="cta-band">
        <div>
          <h2>Notice something that needs fixing?</h2>
          <p>
            Submit the details through CivicTrack and keep track of what happens next.
          </p>
        </div>
        <Link className="button button-light" to="/register">
          Report an Issue <ArrowRight size={16} />
        </Link>
      </section>

      <div className="disclaimer">
        <MapPin size={16} />
        CivicTrack is a demonstration prototype and is not connected to a municipal authority.
      </div>
    </div>
  );
}
