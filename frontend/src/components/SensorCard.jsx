function getStatusColor(value, type) {
  if (value === null || value === undefined) return { accent: "#5d8ba8", bg: "rgba(93,139,168,0.08)", label: "NO DATA" };

  const thresholds = {
    temperature:     { warn: 32, crit: 38 },
    humidity:        { warn: 70, crit: 85 },
    pm25:            { warn: 55, crit: 110 },
    pm10:            { warn: 100, crit: 200 },
    co2:             { warn: 500, crit: 700 },
    nh3:             { warn: 25, crit: 45 },
    heartRate:       { warn: 90, crit: 110 },
    bodyTemperature: { warn: 37.5, crit: 38.5 },
  };

  const t = thresholds[type];
  if (!t) {
    if (value < 50)  return { accent: "#22c55e", bg: "rgba(34,197,94,0.08)",  label: "NORMAL" };
    if (value < 100) return { accent: "#ffb800", bg: "rgba(255,184,0,0.08)",  label: "WARN" };
                     return { accent: "#ff4d6d", bg: "rgba(255,77,109,0.08)", label: "ALERT" };
  }
  if (value < t.warn) return { accent: "#00ffb3", bg: "rgba(0,255,179,0.07)",  label: "NOMINAL" };
  if (value < t.crit) return { accent: "#ffb800", bg: "rgba(255,184,0,0.08)",  label: "CAUTION" };
                      return { accent: "#ff4d6d", bg: "rgba(255,77,109,0.08)", label: "ALERT" };
}

const sensorIcons = {
  temperature:     "🌡",
  humidity:        "💧",
  pm25:            "🌫",
  pm10:            "🌬",
  co2:             "⬡",
  nh3:             "⚗",
  heartRate:       "♥",
  bodyTemperature: "🌡",
};

function SensorCard({ title, value, unit, type }) {
  const { accent, bg, label } = getStatusColor(value, type);

  return (
    <div style={{
      background: "var(--bg-card)",
      border: `1px solid ${accent}22`,
      borderTop: `2px solid ${accent}`,
      borderRadius: "var(--radius-md)",
      padding: "18px 20px",
      flex: "1 1 180px",
      minWidth: "160px",
      maxWidth: "220px",
      position: "relative",
      overflow: "hidden",
      transition: "border-color 0.4s, transform 0.2s",
      cursor: "default",
    }}
    onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
    onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
    >
      {/* Background glow blob */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: bg,
        borderRadius: "var(--radius-md)",
      }}/>

      {/* Status badge */}
      <div style={{
        position: "absolute", top: "12px", right: "12px",
        fontFamily: "var(--font-display)", fontSize: "8px",
        letterSpacing: "0.15em", color: accent,
        padding: "3px 7px",
        border: `1px solid ${accent}44`,
        borderRadius: "3px",
      }}>{label}</div>

      {/* Icon + Title */}
      <div style={{ marginBottom: "14px", position: "relative" }}>
        <div style={{ fontSize: "20px", marginBottom: "6px" }}>
          {sensorIcons[type] || "◈"}
        </div>
        <div style={{
          fontFamily: "var(--font-display)", fontSize: "9px",
          letterSpacing: "0.2em", color: "var(--text-muted)",
          textTransform: "uppercase",
        }}>{title}</div>
      </div>

      {/* Value */}
      <div style={{ position: "relative", display: "flex", alignItems: "baseline", gap: "5px" }}>
        <span style={{
          fontFamily: "var(--font-display)", fontSize: "26px",
          fontWeight: 700, color: accent,
          lineHeight: 1,
        }}>
          {value ?? "—"}
        </span>
        <span style={{
          fontFamily: "var(--font-display)", fontSize: "10px",
          color: "var(--text-muted)", letterSpacing: "0.1em",
        }}>{unit}</span>
      </div>

      {/* Mini bar indicator */}
      <div style={{
        marginTop: "14px", height: "2px",
        background: "rgba(255,255,255,0.06)",
        borderRadius: "1px", overflow: "hidden",
        position: "relative",
      }}>
        <div style={{
          height: "100%", width: "60%",
          background: accent,
          borderRadius: "1px",
          transition: "width 0.6s ease",
        }}/>
      </div>
    </div>
  );
}

export default SensorCard;