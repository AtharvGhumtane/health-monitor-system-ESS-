const sdgGoals = [
  {
    number: 3,
    title: "Good Health & Well-Being",
    description: "Monitoring BMI, body temperature, and heart rate enables early detection of health anomalies and promotes community wellness.",
    metrics: ["BMI Tracking", "Heart Rate", "Body Temperature"],
    accent: "#00ffb3",
    icon: "♥",
  },
  {
    number: 11,
    title: "Sustainable Cities & Communities",
    description: "Continuous air quality monitoring of PM2.5, PM10, CO₂, and NH₃ helps build healthier, more resilient urban environments.",
    metrics: ["PM 2.5", "PM 10", "NH₃ Levels"],
    accent: "#00c8ff",
    icon: "⬡",
  },
  {
    number: 13,
    title: "Climate Action",
    description: "Tracking ambient temperature, humidity, and greenhouse gas levels provides actionable data for environmental stewardship.",
    metrics: ["Temperature", "Humidity", "CO₂ Levels"],
    accent: "#ffb800",
    icon: "◎",
  },
];

function SDGCard({ goal, index }) {
  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: `1px solid ${goal.accent}22`,
        borderLeft: `3px solid ${goal.accent}`,
        borderRadius: "var(--radius-lg)",
        padding: "28px",
        position: "relative",
        overflow: "hidden",
        animation: `fadeUp 0.5s ease ${index * 0.12}s both`,
      }}
    >
      {/* Large number watermark */}
      <div style={{
        position: "absolute", right: "20px", top: "10px",
        fontFamily: "var(--font-display)", fontSize: "80px",
        fontWeight: 900, lineHeight: 1,
        color: `${goal.accent}09`,
        pointerEvents: "none", userSelect: "none",
      }}>{goal.number}</div>

      {/* Header row */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "16px" }}>
        <div style={{
          width: "44px", height: "44px", borderRadius: "50%",
          border: `1px solid ${goal.accent}44`,
          background: `${goal.accent}10`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "20px", color: goal.accent,
          flexShrink: 0,
        }}>{goal.icon}</div>
        <div>
          <div style={{
            fontFamily: "var(--font-display)", fontSize: "9px",
            letterSpacing: "0.25em", color: "var(--text-dim)",
            marginBottom: "3px",
          }}>SDG {goal.number}</div>
          <div style={{
            fontFamily: "var(--font-display)", fontSize: "13px",
            fontWeight: 700, letterSpacing: "0.05em",
            color: goal.accent,
          }}>{goal.title.toUpperCase()}</div>
        </div>
      </div>

      {/* Description */}
      <p style={{
        color: "var(--text-muted)", fontSize: "13px",
        lineHeight: 1.7, marginBottom: "20px",
      }}>{goal.description}</p>

      {/* Metric chips */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {goal.metrics.map(m => (
          <span key={m} style={{
            fontFamily: "var(--font-display)", fontSize: "9px",
            letterSpacing: "0.15em",
            padding: "5px 12px",
            border: `1px solid ${goal.accent}33`,
            borderRadius: "3px",
            color: goal.accent,
            background: `${goal.accent}0c`,
          }}>{m}</span>
        ))}
      </div>
    </div>
  );
}

function SDG() {
  return (
    <div>
      {/* Header */}
      <h1 style={{
        fontFamily: "var(--font-display)", fontSize: "20px",
        fontWeight: 700, letterSpacing: "0.1em",
        color: "var(--text-primary)", marginBottom: "4px",
      }}>SDG IMPACT</h1>
      <p style={{ color: "var(--text-muted)", fontSize: "13px", marginBottom: "28px" }}>
        UN Sustainable Development Goals addressed by this system
      </p>
      <div style={{ height: "1px", background: "linear-gradient(90deg, var(--accent-cyan), transparent)", marginBottom: "28px" }}/>

      {/* Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "680px" }}>
        {sdgGoals.map((g, i) => <SDGCard key={g.number} goal={g} index={i} />)}
      </div>

      {/* UN emblem footer note */}
      <div style={{
        marginTop: "32px", padding: "18px 22px",
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-md)",
        display: "flex", alignItems: "center", gap: "14px",
        maxWidth: "680px",
      }}>
        <div style={{
          width: "32px", height: "32px", borderRadius: "50%",
          border: "1px solid var(--text-dim)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "var(--font-display)", fontSize: "10px",
          color: "var(--text-dim)", flexShrink: 0,
        }}>UN</div>
        <p style={{ color: "var(--text-dim)", fontSize: "12px", lineHeight: 1.6 }}>
          This system directly contributes to the United Nations 2030 Agenda for Sustainable Development,
          focusing on community health, urban sustainability, and climate resilience.
        </p>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: none; }
        }
      `}</style>
    </div>
  );
}

export default SDG;