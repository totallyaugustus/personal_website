import { Link } from "react-router-dom";
import { PROFILE } from "../data/archiveData";

export default function AboutPage() {
  return (
    <section>
      <div style={{ marginBottom: "1.75rem" }}>
        <p className="ba-meta-label">// MODULE_01</p>
        <h2 style={{ fontSize: "2rem", fontWeight: 800 }}>ABOUT ME</h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1.25rem" }}>
        <article className="ba-panel" style={{ gridColumn: "1 / -1" }}>
          <span className="ba-meta-label">IDENTITY CARD // {PROFILE.location}</span>
          <h3 style={{ fontSize: "1.35rem", fontWeight: 800, margin: "0.25rem 0 0.6rem" }}>
            {PROFILE.handle}
          </h3>
          <p style={{ fontSize: "0.98rem", color: "var(--ink-muted)", lineHeight: 1.6, maxWidth: "68ch" }}>
            {PROFILE.bio}
          </p>
          <div style={{ marginTop: "1.25rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <Link to="/projects" className="ba-btn active">
              <span>NOT FINISHED</span>
            </Link>
            <Link to="/awards" className="ba-btn">
              <span>ALSO IDK</span>
            </Link>
          </div>
        </article>

        <article className="ba-panel">
          <span className="ba-meta-label">FOCUS_AREAS</span>
          <h3 style={{ fontSize: "1.15rem", fontWeight: 800, margin: "0.25rem 0 0.75rem" }}>
            Core Disciplines
          </h3>
          <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
            {(PROFILE.focus || ["Systems Programming", "Algorithms", "Web Engineering"]).map((item) => (
              <span key={item} className="ba-badge" style={{ background: "#e2f1ff", color: "var(--accent-blue)" }}>
                <span>{item}</span>
              </span>
            ))}
          </div>
        </article>

        <article className="ba-panel">
          <span className="ba-meta-label">TELEMETRY // STATUS</span>
          <h3 style={{ fontSize: "1.15rem", fontWeight: 800, margin: "0.25rem 0 0.75rem" }}>
            Active Node Info
          </h3>
          <p style={{ fontSize: "0.92rem", color: "var(--ink-muted)", lineHeight: 1.6 }}>
            <strong style={{ color: "var(--ink-navy)" }}>Track:</strong> {PROFILE.title}
          </p>
          <p style={{ fontSize: "0.92rem", color: "var(--ink-muted)", lineHeight: 1.6, marginTop: "0.35rem" }}>
            <strong style={{ color: "var(--ink-navy)" }}>Status:</strong> {PROFILE.status}
          </p>
        </article>
      </div>
    </section>
  );
}