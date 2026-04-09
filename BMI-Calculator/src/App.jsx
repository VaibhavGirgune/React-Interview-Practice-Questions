import React from "react";

function App() {
  return (
    <>
      <div className="app">
        <div className="container">
          <h1 className="text-2xl font-bold text-gray-500">
            BMI Calculator 🚀
          </h1>

          <form>
            <div>
              <label>Weight(ibs)</label>
              <input type="text" placeholder="Enter your weight" />
            </div>

            <div>
              <label>Height(in)</label>
              <input type="text" placeholder="Enter your height" />
            </div>

            <div className="btn-group">
              <button type="submit" className="btn">
                Calculate
              </button>
              <button className="btn btn-outline">Reload</button>
            </div>

            <div className="center">
              <h3>Your BMI is:</h3>
              <p></p>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default App;
