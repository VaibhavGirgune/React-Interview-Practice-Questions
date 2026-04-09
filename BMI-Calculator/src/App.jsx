import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [weight, setWeight] = useState(""); // Changed to empty string for cleaner placeholder
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [message, setMessage] = useState("");

  function Calculate(e) {
    e.preventDefault();
    if (!weight || !height || weight <= 0 || height <= 0) {
      toast.error("Please enter valid weight and height");
      return;
    }

    const w = parseFloat(weight);
    const h = parseFloat(height);
    const bmiValue = ((w / (h * h)) * 703).toFixed(1); // Added toFixed(1) for professional look

    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setMessage("Underweight");
      toast.error("Underweight");
    } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      setMessage("Healthy");
      toast.success("Healthy");
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      setMessage("Overweight");
      toast.error("Overweight");
    } else {
      setMessage("Obese");
      toast.error("Obese");
    }
  }

  function reload(e) {
    e.preventDefault();
    setBmi("");
    setMessage("");
    setWeight("");
    setHeight("");
  }

  return (
    <>
      <div className="app">
        {/* 1. Added these for the movable geometric background */}
        <div className="shape circle"></div>
        <div className="shape triangle"></div>
        <div className="shape hexagon"></div>

        {/* 2. Container with professional alignment */}
        <div className="container">
          <h1>BMI Calculator 🚀</h1>
          <span className="subtitle">Enter your details below to calculate your BMI</span>

          <form onSubmit={Calculate}>
            <div className="form-group">
              <label>Weight (lbs)</label>
              <input
                type="number"
                placeholder="e.g. 160"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Height (in)</label>
              <input
                type="number"
                placeholder="e.g. 68"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
              />
            </div>

            <div className="button-row">
              <button type="submit" className="btn btn-primary">
                Calculate
              </button>
              <button type="button" className="btn btn-outline" onClick={reload}>
                Reload
              </button>
            </div>

            {/* 3. Results section */}
            {bmi && (
              <div className="result-box">
                <h3>Your BMI is:</h3>
                <p className="result-value">{bmi}</p>
                <p style={{ color: "#64748b", fontWeight: "600" }}>{message}</p>
              </div>
            )}
          </form>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2000} theme="colored" />
    </>
  );
}

export default App;