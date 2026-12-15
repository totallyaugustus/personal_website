import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, NavLink, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import AwardsPage from "./pages/AwardsPage";

function TacticalShell({ children }) {
  const { pathname } = useLocation();
  const [clock, setClock] = useState(() =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setClock(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const moduleName = pathname === "/" ? "LOBBY_00" : pathname.replace("/", "").toUpperCase();

  return (
    <>
      <div className="ba-canvas-bg" aria-hidden="true" />
      <div className="ba-watermark" aria-hidden="true">ARCHIVE // 01</div>

      <header className="ba-topbar">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span className="ba-badge"><span>SHITTIM.OS // {moduleName}</span></span>
          <span className="ba-meta-label" style={{ margin: 0 }}>VER 2.6</span>
        </div>
        <div className="ba-telemetry">
          <span>KIVOTOS_NET · ONLINE</span>
          <span>{clock}</span>
        </div>
      </header>

      <main key={pathname} className="ba-stage">
        {children}
      </main>

      <nav className="ba-bottom-nav" aria-label="Primary Navigation">
        <NavLink to="/" end className="ba-btn"><span>01 // LOBBY</span></NavLink>
        <NavLink to="/projects" className="ba-btn"><span>02 // PROJECTS</span></NavLink>
        <NavLink to="/awards" className="ba-btn"><span>03 // AWARDS</span></NavLink>
      </nav>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <TacticalShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/awards" element={<AwardsPage />} />
        </Routes>
      </TacticalShell>
    </BrowserRouter>
  );
}