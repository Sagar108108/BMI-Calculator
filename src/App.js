import React, { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState("");

  const calculateBMI = () => {
    if (!weight || !height) {
      setMessage("Please enter both weight and height.");
      return;
    }

    const heightInMeters = height / 100; // cm to meters
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);

    if (bmiValue < 18.5) setMessage("Underweight");
    else if (bmiValue >= 18.5 && bmiValue < 24.9) setMessage("Normal weight");
    else if (bmiValue >= 25 && bmiValue < 29.9) setMessage("Overweight");
    else setMessage("Obese");
  };

  return (
    <div className="bmi-container">
      <h1>BMI Calculator</h1>
      <div className="form">
        <input
          type="number"
          placeholder="Enter weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
        <button onClick={calculateBMI}>Calculate BMI</button>
      </div>
      {bmi && (
        <div className="result">
          <h2>Your BMI: {bmi}</h2>
          <p>Status: {message}</p>
        </div>
      )}
    </div>
  );
}

export default App;
