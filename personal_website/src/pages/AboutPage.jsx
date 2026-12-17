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
          <span className="ba-meta-label">EMAIL // simonshen0306@gmail.com</span>
          <h3 style={{ fontSize: "1.35rem", fontWeight: 800, margin: "0.25rem 0 0.6rem" }}>
            {}
          </h3>
          <p style={{ fontSize: "0.98rem", color: "var(--ink-muted)", lineHeight: 1.6, maxWidth: "68ch" }}>
            {PROFILE.bio}
          </p>
          <div style={{ marginTop: "1.25rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <Link to="https://github.com/totallyaugustus" className="ba-btn">
              <span>GitHub</span>
            </Link>
            <Link to="https://www.linkedin.com/in/simon-0306-shen/" className="ba-btn">
              <span>LinkedIn</span>
            </Link>
            <a
              href={`${import.meta.env.BASE_URL}Simon_Shen_Resume.pdf`}
              download="Simon_Shen_Resume.pdf"
              className="ba-btn"
            >
              <span>Resume</span>
            </a>
            <Link to="https://codeforces.com/profile/totallyAugustus" className="ba-btn">
              <span>Codeforces</span>
            </Link>
            <Link to="https://dmoj.ca/user/CubixularHelix" className="ba-btn">
              <span>DMOJ</span>
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}