import { useState } from "react";
import { PROJECTS } from "../data/archiveData";

const FILTERS = ["ALL", "WEB", "SYSTEMS", "ALGO"];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("ALL");
  const visible = filter === "ALL" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "1.75rem" }}>
        <div>
          <p className="ba-meta-label">// MODULE_02 · DEPLOYED ARTIFACTS</p>
          <h2 style={{ fontSize: "2rem", fontWeight: 800 }}>PROJECT ROSTER</h2>
        </div>

        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`ba-btn ${filter === cat ? "active" : ""}`}
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.25rem" }}>
        {visible.map((prj) => (
          <article key={prj.id} className="ba-panel">
            <span className="ba-meta-label">{prj.id} // {prj.category}</span>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 800, margin: "0.25rem 0 0.6rem" }}>{prj.name}</h3>
            <p style={{ fontSize: "0.92rem", color: "var(--ink-muted)", lineHeight: 1.5 }}>{prj.summary}</p>
            <div style={{ marginTop: "1rem", display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
              {prj.stack.map((tech) => (
                <span key={tech} className="ba-badge" style={{ background: "#e2f1ff", color: "var(--accent-blue)" }}>
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}