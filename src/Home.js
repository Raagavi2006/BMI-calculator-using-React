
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
