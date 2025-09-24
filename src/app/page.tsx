"use client";

import { useState } from "react";

export default function BMICalculator() {
  const [weight, setWeight] = useState<number | "">("");
  const [height, setHeight] = useState<number | "">("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [status, setStatus] = useState<string>("");

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    if (weight && height) {
      const hMeters = height / 100; // cm → meters
      const result = weight / (hMeters * hMeters);
      setBmi(parseFloat(result.toFixed(1)));

      if (result < 18.5) setStatus("Underweight");
      else if (result >= 18.5 && result < 24.9) setStatus("Normal");
      else if (result >= 25 && result < 29.9) setStatus("Overweight");
      else setStatus("Obese");
    }
  };

  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f8fafc",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <section
        style={{
          maxWidth: "500px",
          margin: "0 auto",
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          border: "4px solid #0d6efd",
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            color: "#0d6efd",
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          ⚖️ BMI Calculator
        </h1>

        <form
          onSubmit={calculateBMI}
          style={{
            display: "grid",
            gap: "14px",
          }}
        >
          <input
            type="number"
            placeholder="Enter weight (kg)"
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
            required
            style={{
              padding: "12px",
              border: "2px solid #0d6efd",
              borderRadius: "8px",
            }}
          />

          <input
            type="number"
            placeholder="Enter height (cm)"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            required
            style={{
              padding: "12px",
              border: "2px solid #0d6efd",
              borderRadius: "8px",
            }}
          />

          <button
            type="submit"
            style={{
              padding: "12px",
              background: "#0d6efd",
              color: "white",
              fontWeight: "bold",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Calculate
          </button>
        </form>

        {bmi !== null && (
          <div
            style={{
              marginTop: "20px",
              padding: "16px",
              borderRadius: "8px",
              background: "#e0f2fe",
              border: "2px solid #0d6efd",
              textAlign: "center",
            }}
          >
            <h2 style={{ margin: 0, color: "#0d6efd" }}>
              Your BMI: {bmi}
            </h2>
            <p style={{ margin: "8px 0 0 0", fontWeight: "bold" }}>{status}</p>
          </div>
        )}
      </section>
    </main>
  );
}
