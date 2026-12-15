import { useState } from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../data/archiveData";

export default function HomePage() {
  const [boosted, setBoosted] = useState(false);

  return (
    <section style={{ minHeight: "72vh", display: "grid", alignItems: "center", gridTemplateColumns: "1.2fr 0.8fr", gap: "2rem" }}>
      <div>
        <p className="ba-meta-label">// blue? archive??</p>
        <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
          {PROFILE.handle}
        </h1>
        <p style={{ marginTop: "0.75rem", fontSize: "1.1rem", color: "var(--ink-muted)", maxWidth: "48ch" }}>
          {PROFILE.title}
        </p>

        <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Link to="/projects" className="ba-btn active">
            <span>TOUCH TO START // PROJECTS</span>
          </Link>
          <Link to="/awards" className="ba-btn">
            <span>HONORS & AWARDS</span>
          </Link>
        </div>
      </div>

      {/* Interactive Geometric Halo */}
      <div
        onClick={() => setBoosted((b) => !b)}
        title="Click to calibrate halo rotation"
        style={{ display: "grid", placeItems: "center", cursor: "pointer" }}
      >
        <svg
          width="240"
          height="240"
          viewBox="0 0 200 200"
          style={{
            animation: `spinSlow ${boosted ? "3s" : "18s"} linear infinite`,
            filter: "drop-shadow(0 0 18px rgba(0, 168, 255, 0.35))"
          }}
        >
          <circle cx="100" cy="100" r="82" fill="none" stroke="#00a8ff" strokeWidth="2.5" strokeDasharray="36 14 8 14" />
          <circle cx="100" cy="100" r="62" fill="none" stroke="#128afa" strokeWidth="1.5" strokeDasharray="12 10" />
          <polygon points="100,26 164,136 36,136" fill="none" stroke="#00a8ff" strokeWidth="2" />
          <circle cx="100" cy="100" r="8" fill="#00a8ff" />
        </svg>
        <span className="ba-meta-label" style={{ marginTop: "0.75rem" }}>
          HALO_SYNC: {boosted ? "OVERDRIVE" : "NOMINAL"}
        </span>
      </div>
    </section>
  );
}