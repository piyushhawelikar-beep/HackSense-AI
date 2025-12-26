
import React, { useState } from "react";

export default function App() {
  const [domain, setDomain] = useState("Healthcare");
  const [level, setLevel] = useState("Medium");
  const [result, setResult] = useState(null);

  const generate = async () => {
    const res = await fetch("http://localhost:5000/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ domain, level })
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <div style={{ fontFamily: "Arial", padding: 40, background: "#0f172a", minHeight: "100vh", color: "white" }}>
      <h1 style={{ fontSize: 40 }}>HackSense AI ⚡</h1>
      <p>From confusion to creation — in minutes</p>

      <div style={{ marginTop: 20 }}>
        <select onChange={e => setDomain(e.target.value)}>
          <option>Healthcare</option>
          <option>Education</option>
          <option>Environment</option>
          <option>AI & Automation</option>
        </select>

        <select onChange={e => setLevel(e.target.value)} style={{ marginLeft: 10 }}>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        <button onClick={generate} style={{ marginLeft: 10 }}>Generate 🚀</button>
      </div>

      {result && (
        <pre style={{ background: "#020617", padding: 20, marginTop: 20 }}>
{JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
