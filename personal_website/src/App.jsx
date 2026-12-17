import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, NavLink, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import AwardsPage from "./pages/AwardsPage";
import CustomCursor from './components/CustomCursor';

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

  const MODULE_LABELS = {
    "/": "HOME",
    "/about": "ABOUT ME",
    "/projects": "PROJECTS",
    "/awards": "AWARDS",
  };

  const moduleName =
    MODULE_LABELS[pathname] ?? pathname.replace(/^\/+/, "").toUpperCase();

  return (
    <>
      <div className="ba-canvas-bg" aria-hidden="true" />
      <div className="ba-watermark" aria-hidden="true">
        {"#include <bits/stdc++.h>"}
        <br />
        {"#define int long long"}
      </div>

      <header className="ba-topbar">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span className="ba-badge"><span>// {moduleName} //</span></span>
          <span className="ba-meta-label" style={{ margin: 0 }}>VER 1.0</span>
        </div>
        <div className="ba-telemetry">
          <span>{clock}</span>
        </div>
      </header>

      <main key={pathname} className="ba-stage">
        {children}
      </main>

      <nav className="ba-bottom-nav" aria-label="Primary Navigation">
        <NavLink to="/" end className="ba-btn"><span>HOME</span></NavLink>
        <NavLink to="/about" className="ba-btn"><span>ABOUT ME</span></NavLink>
        <NavLink to="/projects" className="ba-btn"><span>PROJECTS</span></NavLink>
        <NavLink to="/awards" className="ba-btn"><span>AWARDS</span></NavLink>
      </nav>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CustomCursor src="/ba-cursor.png" size={16} />
      <TacticalShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/awards" element={<AwardsPage />} />
        </Routes>
      </TacticalShell>
    </BrowserRouter>
  );
}