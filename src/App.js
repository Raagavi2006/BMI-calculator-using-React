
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
