import { useState } from "react";

const bmiCategories = [
  { range: "< 18.5", label: "Underweight", color: "#00c8ff" },
  { range: "18.5 – 24.9", label: "Normal",      color: "#00ffb3" },
  { range: "25 – 29.9", label: "Overweight",   color: "#ffb800" },
  { range: "≥ 30",     label: "Obese",         color: "#ff4d6d" },
];

const categoryColor = (cat) => {
  if (!cat) return "var(--accent-cyan)";
  if (cat.toLowerCase().includes("normal"))      return "#00ffb3";
  if (cat.toLowerCase().includes("under"))       return "#00c8ff";
  if (cat.toLowerCase().includes("over"))        return "#ffb800";
  if (cat.toLowerCase().includes("obese"))       return "#ff4d6d";
  return "var(--accent-cyan)";
};

function InputField({ label, value, onChange, placeholder, unit }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label style={{
        display: "block", marginBottom: "8px",
        fontFamily: "var(--font-display)", fontSize: "9px",
        letterSpacing: "0.25em", color: "var(--text-muted)",
        textTransform: "uppercase",
      }}>{label}</label>
      <div style={{ position: "relative" }}>
        <input
          type="number"
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          required
          style={{
            width: "100%",
            background: "var(--bg-deep)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-sm)",
            padding: "12px 50px 12px 16px",
            color: "var(--text-primary)",
            fontFamily: "var(--font-display)", fontSize: "14px",
            outline: "none",
            transition: "border-color 0.2s",
          }}
          onFocus={e => e.target.style.borderColor = "var(--accent-cyan)"}
          onBlur={e => e.target.style.borderColor = "var(--border)"}
        />
        <span style={{
          position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
          fontFamily: "var(--font-display)", fontSize: "10px",
          color: "var(--text-dim)", letterSpacing: "0.1em",
        }}>{unit}</span>
      </div>
    </div>
  );
}

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!height || !weight) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/bmi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ height, weight }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      // Mock result for demo
      const h = parseFloat(height) / 100;
      const w = parseFloat(weight);
      const bmi = w / (h * h);
      let category = "Normal";
      let message = "Your BMI is within the healthy range.";
      if (bmi < 18.5) { category = "Underweight"; message = "Consider a balanced diet to reach a healthy weight."; }
      else if (bmi >= 25 && bmi < 30) { category = "Overweight"; message = "Light exercise and a balanced diet may help."; }
      else if (bmi >= 30) { category = "Obese"; message = "Please consult a healthcare provider."; }
      setResult({ bmi, category, message });
    }
    setLoading(false);
  };

  const accent = result ? categoryColor(result.category) : "var(--accent-cyan)";
  const bmiPercent = result ? Math.min(100, ((result.bmi - 10) / 30) * 100) : 0;

  return (
    <div style={{ maxWidth: "520px" }}>
      {/* Header */}
      <h1 style={{
        fontFamily: "var(--font-display)", fontSize: "20px",
        fontWeight: 700, letterSpacing: "0.1em",
        color: "var(--text-primary)", marginBottom: "4px",
      }}>HEALTH INPUT</h1>
      <p style={{ color: "var(--text-muted)", fontSize: "13px", marginBottom: "28px" }}>
        Body Mass Index Calculator
      </p>
      <div style={{ height: "1px", background: "linear-gradient(90deg, var(--accent-cyan), transparent)", marginBottom: "28px" }}/>

      {/* Form card */}
      <div style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "28px",
        marginBottom: "20px",
      }}>
        <InputField label="Height" value={height} onChange={setHeight} placeholder="175" unit="CM" />
        <InputField label="Weight" value={weight} onChange={setWeight} placeholder="70"  unit="KG" />

        <button
          onClick={handleSubmit}
          disabled={loading || !height || !weight}
          style={{
            width: "100%",
            padding: "13px",
            background: loading ? "rgba(0,200,255,0.1)" : "rgba(0,200,255,0.12)",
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
          {loading ? "CALCULATING..." : "CALCULATE BMI →"}
        </button>
      </div>

      {/* Result card */}
      {result && (
        <div style={{
          background: "var(--bg-card)",
          border: `1px solid ${accent}33`,
          borderTop: `2px solid ${accent}`,
          borderRadius: "var(--radius-lg)",
          padding: "28px",
          animation: "fadeIn 0.4s ease",
        }}>
          {/* BMI value */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: "10px", marginBottom: "20px" }}>
            <span style={{
              fontFamily: "var(--font-display)", fontSize: "52px",
              fontWeight: 900, lineHeight: 1, color: accent,
            }}>{result.bmi.toFixed(1)}</span>
            <div style={{ paddingBottom: "6px" }}>
              <div style={{
                fontFamily: "var(--font-display)", fontSize: "10px",
                letterSpacing: "0.2em", color: "var(--text-muted)"
              }}>BMI INDEX</div>
              <div style={{
                fontFamily: "var(--font-display)", fontSize: "14px",
                fontWeight: 700, letterSpacing: "0.1em", color: accent,
              }}>{result.category.toUpperCase()}</div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ marginBottom: "20px" }}>
            <div style={{
              height: "4px", background: "rgba(255,255,255,0.06)",
              borderRadius: "2px", overflow: "hidden",
            }}>
              <div style={{
                height: "100%", width: `${bmiPercent}%`,
                background: accent, borderRadius: "2px",
                transition: "width 0.8s ease",
              }}/>
            </div>
            <div style={{
              display: "flex", justifyContent: "space-between",
              marginTop: "5px",
              fontFamily: "var(--font-display)", fontSize: "8px",
              letterSpacing: "0.1em", color: "var(--text-dim)",
            }}>
              <span>10</span><span>18.5</span><span>25</span><span>30</span><span>40+</span>
            </div>
          </div>

          <p style={{ color: "var(--text-muted)", fontSize: "13px", lineHeight: 1.6 }}>{result.message}</p>
        </div>
      )}

      {/* Reference table */}
      <div style={{
        marginTop: "20px",
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-md)",
        padding: "20px",
      }}>
        <div style={{
          fontFamily: "var(--font-display)", fontSize: "9px",
          letterSpacing: "0.25em", color: "var(--text-dim)",
          marginBottom: "14px"
        }}>REFERENCE SCALE</div>
        {bmiCategories.map(c => (
          <div key={c.label} style={{
            display: "flex", alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 0",
            borderBottom: "1px solid var(--border)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "3px", height: "16px", background: c.color, borderRadius: "2px" }}/>
              <span style={{ fontSize: "13px", color: "var(--text-primary)" }}>{c.label}</span>
            </div>
            <span style={{
              fontFamily: "var(--font-display)", fontSize: "10px",
              color: c.color, letterSpacing: "0.05em",
            }}>{c.range}</span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
      `}</style>
    </div>
  );
}

export default BMI;