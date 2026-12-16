import { AWARDS } from "../data/archiveData";

export default function AwardsPage() {
  return (
    <section>
      <p className="ba-meta-label">// MODULE_03</p>
      <h2 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "1.5rem" }}>AWARDS & ACHIEVEMENTS</h2>

      <div style={{ display: "grid", gap: "1rem" }}>
        {AWARDS.map((item) => (
          <article key={item.id} className="ba-panel">
            <span className="ba-meta-label">{item.id} // {item.month} · {item.year}</span>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 800, marginTop: "0.2rem" }}>{item.title}</h3>
            <p style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--accent-blue)", marginTop: "0.15rem" }}>
              {item.issuer}
            </p>
            <p style={{ fontSize: "0.92rem", color: "var(--ink-muted)", marginTop: "0.4rem", lineHeight: 1.5 }}>
              {item.summary}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}