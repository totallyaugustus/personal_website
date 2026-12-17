import { useState } from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../data/archiveData";

export default function HomePage() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      style={{
        minHeight: "72vh",
        display: "grid",
        alignItems: "center",
        gridTemplateColumns: "1.2fr 0.8fr",
        gap: "2rem",
      }}
    >
      <div>
        <p className="ba-meta-label">
          // inspired by blue archive (including the gradient)
        </p>
        <h1
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          {PROFILE.handle}
        </h1>
        <p
          style={{
            marginTop: "0.75rem",
            fontSize: "1.1rem",
            color: "var(--ink-muted)",
            maxWidth: "48ch",
          }}
        >
          {PROFILE.title}
        </p>

        <div
          style={{
            marginTop: "2rem",
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <Link to="/about" className="ba-btn">
            <span>ABOUT ME</span>
          </Link>
        </div>
      </div>

      {/* pfp */}
      <a
        href="https://bluearchive.fandom.com/wiki/Hanuma_Makoto"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "grid",
          placeItems: "center",
          gap: "0.75rem",
          textDecoration: "none",
          color: "inherit",
          cursor: "pointer",
          transform: hovered
            ? "translateY(-3px) scale(1.02)"
            : "translateY(0) scale(1)",
          transition: "transform 180ms ease",
        }}
      >
        <img
          src={`${import.meta.env.BASE_URL}pfp-circle.png`}
          alt="Hanuma Makoto profile graphic"
          style={{
            width: "240px",
            height: "240px",
            objectFit: "contain",
            filter: hovered
              ? "drop-shadow(0 0 24px rgba(0, 168, 255, 0.65))"
              : "drop-shadow(0 0 18px rgba(0, 168, 255, 0.35))",
            transition: "filter 180ms ease",
          }}
        />
        <span
          className="ba-meta-label"
          style={{
            marginTop: 0,
            color: hovered ? "var(--accent-blue, #00a8ff)" : "var(--ink-muted)",
            transition: "color 180ms ease",
          }}
        >
          {hovered ? "WIKI ↗" : "my profile picture"}
        </span>
      </a>
    </section>
  );
}