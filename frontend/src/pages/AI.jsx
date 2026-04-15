import { useState } from "react";

const mockRecommendations = [
  {
    category: "Air Quality",
    severity: "warn",
    icon: "🌫",
    title: "Elevated PM2.5 detected",
    body: "Air particulate matter is above safe thresholds. Avoid prolonged outdoor activity. Use an N95 mask in heavily exposed areas.",
  },
  {
    category: "Hydration",
    severity: "info",
    icon: "💧",
    title: "Stay hydrated",
    body: "Ambient temperature and humidity levels suggest elevated perspiration. Increase fluid intake to at least 2.5L today.",
  },
  {
    category: "Fitness",
    severity: "ok",
    icon: "♥",
    title: "Heart rate nominal",
    body: "Current biometric readings are within healthy bounds. Maintain regular moderate exercise — 30 mins of activity is recommended.",
  },
  {
    category: "Environment",
    severity: "warn",
    icon: "⬡",
    title: "CO₂ levels rising",
    body: "Indoor CO₂ concentration is trending upward. Improve ventilation and consider reducing high-emission activities indoors.",
  },
  {
    category: "Nutrition",
    severity: "info",
    icon: "◈",
    title: "BMI within range",
    body: "Your body mass index remains in a healthy range. Sustain your current dietary habits and consult a nutritionist if needed.",
  },
];

const severityMap = {
  ok:   { color: "#00ffb3", label: "NOMINAL",  bg: "rgba(0,255,179,0.07)"  },
  info: { color: "#00c8ff", label: "ADVISORY", bg: "rgba(0,200,255,0.07)"  },
  warn: { color: "#ffb800", label: "CAUTION",  bg: "rgba(255,184,0,0.07)"  },
  crit: { color: "#ff4d6d", label: "CRITICAL", bg: "rgba(255,77,109,0.07)" },
};

function RecommendationCard({ rec, index }) {
  const { color, label, bg } = severityMap[rec.severity];
  return (
    <div style={{
      background: "var(--bg-card)",
      border: `1px solid ${color}22`,
      borderRadius: "var(--radius-md)",
      padding: "20px 22px",
      display: "flex", gap: "16px", alignItems: "flex-start",
      animation: `slideIn 0.4s ease ${index * 0.07}s both`,
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        background: bg, pointerEvents: "none",
      }}/>

      {/* Icon */}
      <div style={{
        width: "40px", height: "40px", flexShrink: 0,
        borderRadius: "8px",
        border: `1px solid ${color}33`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "18px", position: "relative",
      }}>{rec.icon}</div>

      {/* Content */}
      <div style={{ flex: 1, position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "5px" }}>
          <span style={{
            fontFamily: "var(--font-display)", fontSize: "12px",
            fontWeight: 700, color: "var(--text-primary)",
          }}>{rec.title}</span>
          <span style={{
            fontFamily: "var(--font-display)", fontSize: "8px",
            letterSpacing: "0.15em", color,
            padding: "2px 7px",
            border: `1px solid ${color}44`,
            borderRadius: "3px",
          }}>{label}</span>
        </div>
        <div style={{
          fontFamily: "var(--font-display)", fontSize: "9px",
          letterSpacing: "0.15em", color: "var(--text-dim)",
          marginBottom: "8px",
        }}>{rec.category.toUpperCase()}</div>
        <p style={{ color: "var(--text-muted)", fontSize: "13px", lineHeight: 1.6, margin: 0 }}>
          {rec.body}
        </p>
      </div>
    </div>
  );
}

function AI() {
  const [recs, setRecs] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFetch = () => {
    setLoading(true);
    setRecs(null);
    setTimeout(() => {
      setRecs(mockRecommendations);
      setLoading(false);
    }, 1400);
  };

  return (
    <div style={{ maxWidth: "680px" }}>
      {/* Header */}
      <h1 style={{
        fontFamily: "var(--font-display)", fontSize: "20px",
        fontWeight: 700, letterSpacing: "0.1em",
        color: "var(--text-primary)", marginBottom: "4px",
      }}>AI RECOMMENDATIONS</h1>
      <p style={{ color: "var(--text-muted)", fontSize: "13px", marginBottom: "28px" }}>
        Intelligent analysis of your environment & biometric data
      </p>
      <div style={{ height: "1px", background: "linear-gradient(90deg, var(--accent-cyan), transparent)", marginBottom: "28px" }}/>

      {/* CTA card */}
      <div style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "28px",
        marginBottom: "24px",
        display: "flex", alignItems: "center",
        justifyContent: "space-between", gap: "20px",
        flexWrap: "wrap",
      }}>
        <div>
          <div style={{
            fontFamily: "var(--font-display)", fontSize: "11px",
            letterSpacing: "0.2em", color: "var(--text-muted)",
            marginBottom: "6px",
          }}>ANALYSIS ENGINE</div>
          <p style={{ color: "var(--text-primary)", fontSize: "14px", lineHeight: 1.6, maxWidth: "340px" }}>
            Cross-reference live sensor data with health baselines to generate personalised recommendations.
          </p>
        </div>

        <button
          onClick={handleFetch}
          disabled={loading}
          style={{
            padding: "12px 28px", flexShrink: 0,
            background: loading ? "rgba(0,200,255,0.05)" : "rgba(0,200,255,0.12)",
            border: "1px solid var(--accent-cyan)",
            borderRadius: "var(--radius-sm)",
            color: "var(--accent-cyan)",
            fontFamily: "var(--font-display)", fontSize: "11px",
            fontWeight: 700, letterSpacing: "0.2em",
            cursor: loading ? "wait" : "pointer",
            transition: "background 0.2s",
          }}
          onMouseEnter={e => !loading && (e.target.style.background = "rgba(0,200,255,0.2)")}
          onMouseLeave={e => !loading && (e.target.style.background = "rgba(0,200,255,0.12)")}
        >
          {loading ? "ANALYSING..." : "RUN ANALYSIS →"}
        </button>
      </div>

      {/* Loading state */}
      {loading && (
        <div style={{
          display: "flex", flexDirection: "column", gap: "10px",
          padding: "10px 0",
        }}>
          {[1,2,3].map(i => (
            <div key={i} style={{
              height: "82px",
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-md)",
              animation: "shimmer 1.5s infinite alternate",
              opacity: 0.6,
            }}/>
          ))}
        </div>
      )}

      {/* Results */}
      {recs && (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{
            fontFamily: "var(--font-display)", fontSize: "9px",
            letterSpacing: "0.25em", color: "var(--text-dim)",
            marginBottom: "4px",
          }}>{recs.length} RECOMMENDATIONS GENERATED</div>
          {recs.map((r, i) => <RecommendationCard key={i} rec={r} index={i} />)}
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-12px); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes shimmer {
          from { opacity: 0.4; }
          to   { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
}

export default AI;