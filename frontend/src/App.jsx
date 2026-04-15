import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import BMI from "./pages/BMI";
import SDG from "./pages/SDG";
import AI from "./pages/AI";

const navItems = [
  { to: "/",    label: "Dashboard", icon: "⬡" },
  { to: "/bmi", label: "Health",    icon: "◈" },
  { to: "/sdg", label: "SDG",       icon: "◎" },
  { to: "/ai",  label: "AI",        icon: "◇" },
];

function NavLink({ to, label, icon }) {
  const location = useLocation();
  const active = location.pathname === to;

  return (
    <Link to={to} style={{
      display: "flex",
      alignItems: "center",
      gap: "8px",
      padding: "8px 18px",
      borderRadius: "var(--radius-sm)",
      textDecoration: "none",
      fontFamily: "var(--font-display)",
      fontSize: "11px",
      fontWeight: 500,
      letterSpacing: "0.08em",
      color: active ? "var(--accent-cyan)" : "var(--text-muted)",
      background: active ? "rgba(0,200,255,0.08)" : "transparent",
      border: active ? "1px solid rgba(0,200,255,0.2)" : "1px solid transparent",
      transition: "all 0.2s ease",
    }}>
      <span style={{ fontSize: "14px" }}>{icon}</span>
      {label}
    </Link>
  );
}

function Layout() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Top bar */}
      <header style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(5,13,26,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        padding: "0 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "60px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Logo mark */}
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <polygon points="14,2 26,8 26,20 14,26 2,20 2,8"
              fill="none" stroke="var(--accent-cyan)" strokeWidth="1.5"/>
            <polygon points="14,7 21,11 21,17 14,21 7,17 7,11"
              fill="rgba(0,200,255,0.12)" stroke="var(--accent-cyan)" strokeWidth="1"/>
            <circle cx="14" cy="14" r="3" fill="var(--accent-cyan)"/>
          </svg>
          <div>
            <div style={{
              fontFamily: "var(--font-display)", fontSize: "12px",
              fontWeight: 700, letterSpacing: "0.15em",
              color: "var(--text-primary)"
            }}>SMART COMMUNITY</div>
            <div style={{
              fontFamily: "var(--font-display)", fontSize: "9px",
              letterSpacing: "0.25em", color: "var(--accent-cyan)"
            }}>HEALTH MONITOR</div>
          </div>
        </div>

        <nav style={{ display: "flex", gap: "4px", alignItems: "center" }}>
          {navItems.map(n => <NavLink key={n.to} {...n} />)}
        </nav>

        {/* Live indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
          <span style={{
            width: "7px", height: "7px", borderRadius: "50%",
            background: "var(--accent-teal)",
            boxShadow: "0 0 0 2px rgba(0,255,179,0.3)",
            animation: "pulse 2s infinite",
          }}/>
          <span style={{
            fontFamily: "var(--font-display)", fontSize: "9px",
            letterSpacing: "0.2em", color: "var(--accent-teal)"
          }}>LIVE</span>
        </div>
      </header>

      {/* Page content */}
      <main style={{ flex: 1, padding: "32px" }}>
        <Routes>
          <Route path="/"    element={<Dashboard />} />
          <Route path="/bmi" element={<BMI />} />
          <Route path="/sdg" element={<SDG />} />
          <Route path="/ai"  element={<AI />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid var(--border)",
        padding: "14px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "9px", letterSpacing: "0.2em", color: "var(--text-dim)" }}>
          SCMS © 2025
        </span>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "9px", letterSpacing: "0.2em", color: "var(--text-dim)" }}>
          SDG 3 · SDG 11 · SDG 13
        </span>
      </footer>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;