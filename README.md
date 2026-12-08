# Ex06 – BMI Calculator Using React Router

## Date: 08-12-2026

## Name: RAAGAVI R M

## Reg No: 212224220074

## AIM

To create a BMI Calculator application using React.js and React Router for navigation between different pages.

## ALGORITHM

### STEP 1 – State Initialization
Manage navigation between the Home and Calculator pages using React Router.

### STEP 2 – User Input
Accept height and weight inputs from the user.

### STEP 3 – BMI Calculation
Calculate BMI using the formula:

BMI = Weight (kg) / Height (m)²

### STEP 4 – Display Result
Display the calculated BMI value.

### STEP 5 – Navigation
Navigate between Home and Calculator pages using React Router.

## PROGRAM

### Home.js
```

import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>BMI Calculator</h1>

      <p>
        Welcome to the BMI Calculator application.
      </p>

      <p>
        Calculate Body Mass Index using your
        height and weight.
      </p>

      <Link to="/calculator">
        <button>Go to Calculator</button>
      </Link>
    </div>
  );
}

export default Home;
```

### BMICalculator.js
```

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
```

### App.js
```

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home";
import BMICalculator from "./BMICalculator";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calculator" element={<BMICalculator />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

### App.css
```

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #eaf0f6;
}

.home,
.calculator {
  width: 90%;
  max-width: 450px;
  margin: 100px auto;
  padding: 35px;
  text-align: center;
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
}

h1 {
  color: #1e293b;
}

p {
  color: #475569;
  line-height: 1.6;
}

form {
  display: flex;
  flex-direction: column;
  text-align: left;
  gap: 12px;
  margin-top: 25px;
}

label {
  font-weight: bold;
  color: #334155;
}

input {
  padding: 12px;
  border: 1px solid #cbd5e1;
  border-radius: 7px;
  font-size: 16px;
}

button {
  padding: 12px 20px;
  margin-top: 15px;
  border: none;
  border-radius: 7px;
  background: #0d9488;
  color: white;
  font-size: 16px;
  cursor: pointer;
}

button:hover {
  background: #0f766e;
}

.result {
  margin-top: 20px;
  padding: 15px;
  background: #e0f2f1;
  border-radius: 8px;
}

.error {
  color: #dc2626;
}

.back {
  background: #334155;
}
```

## OUTPUT

<img width="1890" height="1120" alt="Screenshot 2026-12-08 114433" src="https://github.com/user-attachments/assets/9ee1a90b-8fda-438e-afa6-bd2540ed801f" />

## RESULT

The program for creating a BMI Calculator using React Router was successfully implemented and executed.
