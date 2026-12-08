
import React, { useState } from "react";
import { Link } from "react-router-dom";

function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [error, setError] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    const w = Number(weight);
    const h = Number(height);

    if (w <= 0 || h <= 0 || !isFinite(w) || !isFinite(h)) {
      setError("Please enter valid positive values.");
      setBmi(null);
      return;
    }

    const heightInMeters = h / 100;
    const result = w / (heightInMeters * heightInMeters);

    setBmi(result.toFixed(2));
    setError("");
  };

  return (
    <div className="calculator">
      <h1>BMI Calculator</h1>

      <form onSubmit={calculateBMI}>
        <label>Weight (kg)</label>
        <input
          type="number"
          placeholder="Enter weight"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          step="any"
          required
        />

        <label>Height (cm)</label>
        <input
          type="number"
          placeholder="Enter height"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          step="any"
          required
        />

        <button type="submit">Calculate BMI</button>
      </form>

      {error && <p className="error">{error}</p>}

      {bmi !== null && (
        <div className="result">
          <h2>BMI Result: {bmi}</h2>
          <p>
            This is a numerical BMI estimate.
            For children and teenagers, interpretation
            requires age- and sex-specific growth charts.
          </p>
        </div>
      )}

      <Link to="/">
        <button className="back">Back to Home</button>
      </Link>
    </div>
  );
}

export default BMICalculator;
