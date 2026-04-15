import { useEffect, useState } from "react";
import SensorCard from "../components/SensorCard";

const generateMockData = () => ({
  temperature:      parseFloat((25 + Math.random() * 10).toFixed(1)),
  humidity:         parseFloat((50 + Math.random() * 20).toFixed(1)),
  pm25:             Math.floor(50 + Math.random() * 150),
  pm10:             Math.floor(80 + Math.random() * 200),
  co2:              Math.floor(350 + Math.random() * 300),
  nh3:              Math.floor(10 + Math.random() * 50),
  heartRate:        Math.floor(60 + Math.random() * 40),
  bodyTemperature:  parseFloat((36 + Math.random()).toFixed(1)),
});

const sensorMeta = [
  { key: "temperature",     title: "Ambient Temp",  unit: "°C",    type: "temperature",     group: "env" },
  { key: "humidity",        title: "Humidity",      unit: "%",     type: "humidity",        group: "env" },
  { key: "pm25",            title: "PM 2.5",        unit: "µg/m³", type: "pm25",            group: "air" },
  { key: "pm10",            title: "PM 10",         unit: "µg/m³", type: "pm10",            group: "air" },
  { key: "co2",             title: "CO₂",           unit: "ppm",   type: "co2",             group: "air" },
  { key: "nh3",             title: "NH₃",           unit: "ppm",   type: "nh3",             group: "air" },
  { key: "heartRate",       title: "Heart Rate",    unit: "BPM",   type: "heartRate",       group: "bio" },
  { key: "bodyTemperature", title: "Body Temp",     unit: "°C",    type: "bodyTemperature", group: "bio" },
];

function GroupLabel({ label }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "12px",
      marginBottom: "14px", marginTop: "28px",
    }}>
      <span style={{
        fontFamily: "var(--font-display)", fontSize: "9px",
        letterSpacing: "0.3em", color: "var(--text-dim)",
        textTransform: "uppercase",
      }}>{label}</span>
      <div style={{ flex: 1, height: "1px", background: "var(--border)" }}/>
    </div>
  );
}

function Dashboard() {
  const [data, setData] = useState(null);
  const [tick, setTick] = useState(0);
  const [nextIn, setNextIn] = useState(2);

  useEffect(() => {
    setData(generateMockData());
    const interval = setInterval(() => {
      setData(generateMockData());
      setTick(t => t + 1);
      setNextIn(2);
    }, 2000);
    const countdown = setInterval(() => setNextIn(n => Math.max(0, n - 1)), 1000);
    return () => { clearInterval(interval); clearInterval(countdown); };
  }, []);

  const grouped = { env: [], air: [], bio: [] };
  sensorMeta.forEach(s => grouped[s.group].push(s));

  return (
    <div>
      {/* Page header */}
      <div style={{ marginBottom: "8px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div>
          <h1 style={{
            fontFamily: "var(--font-display)", fontSize: "20px",
            fontWeight: 700, letterSpacing: "0.1em",
            color: "var(--text-primary)", marginBottom: "4px",
          }}>SENSOR DASHBOARD</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "13px" }}>
            Real-time environmental & biometric monitoring
          </p>
        </div>

        {/* Update ticker */}
        <div style={{
          fontFamily: "var(--font-display)", fontSize: "10px",
          letterSpacing: "0.15em", color: "var(--text-dim)",
          display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "3px",
        }}>
          <span>UPDATE #{tick}</span>
          <span style={{ color: "var(--accent-teal)" }}>REFRESH IN {nextIn}s</span>
        </div>
      </div>

      {/* Horizontal scan line */}
      <div style={{ height: "1px", background: "linear-gradient(90deg, var(--accent-cyan), transparent)", marginBottom: "4px" }}/>

      {!data ? (
        <div style={{
          display: "flex", alignItems: "center", gap: "12px",
          padding: "40px 0", color: "var(--text-muted)",
          fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.2em",
        }}>
          <span style={{
            width: "8px", height: "8px", borderRadius: "50%",
            background: "var(--accent-cyan)", animation: "pulse 1s infinite",
            display: "inline-block",
          }}/>
          INITIALIZING SENSORS...
        </div>
      ) : (
        <>
          {[
            { key: "env", label: "Environmental Sensors" },
            { key: "air", label: "Air Quality" },
            { key: "bio", label: "Biometric" },
          ].map(({ key, label }) => (
            <div key={key}>
              <GroupLabel label={label} />
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
                {grouped[key].map(s => (
                  <SensorCard
                    key={s.key}
                    title={s.title}
                    value={data[s.key]}
                    unit={s.unit}
                    type={s.type}
                  />
                ))}
              </div>
            </div>
          ))}
        </>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}

export default Dashboard;