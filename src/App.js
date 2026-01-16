import React, { useState } from 'react';
import './App.css';

function App() {
  const [number, setNumber] = useState('');
  const [digits, setDigits] = useState([]);
  const [sum, setSum] = useState(null);
  const [steps, setSteps] = useState([]);

  const calculateSum = () => {
    const numStr = number.toString().replace(/[^0-9]/g, '');
    
    if (!numStr || numStr === '0') {
      alert('Please enter a valid number');
      return;
    }

    const digitArray = numStr.split('').map(Number);
    const negative = number.startsWith('-');
    
    setDigits(digitArray);
    
    const calculationSteps = [];
    let currentSum = 0;
    
    digitArray.forEach((digit, index) => {
      calculationSteps.push({
        step: index + 1,
        digit: digit,
        operation: `${currentSum} + ${digit} = ${currentSum + digit}`
      });
      currentSum += digit;
    });
    
    setSteps(calculationSteps);
    setSum(negative ? -currentSum : currentSum);
  };

  const resetAll = () => {
    setNumber('');
    setDigits([]);
    setSum(null);
    setSteps([]);
  };

  return (
    <div
        className="App"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/program-bg.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
      <div className="container">
        <h1>Sum of Digits Calculator</h1>
        <p className="subtitle">Calculate the sum of all digits in a number</p>
        
        <div className="input-section">
          <div className="input-group">
            <input
              type="text"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="Enter any number"
            />
            <div className="button-group">
              <button onClick={calculateSum} className="calculate-btn">
                Calculate Sum
              </button>
              <button onClick={resetAll} className="reset-btn">
                Reset
              </button>
            </div>
          </div>
        </div>

        {digits.length > 0 && (
          <div className="result-section">
            <div className="number-breakdown">
              <h3>Number Breakdown:</h3>
              <div className="digits-container">
                {digits.map((digit, index) => (
                  <div key={index} className="digit-box">
                    <div className="digit-position">Position {index + 1}</div>
                    <div className="digit-value">{digit}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="sum-display">
              <h2>Sum of Digits: {sum}</h2>
              <div className="formula">
                {digits.join(' + ')} = {sum}
              </div>
            </div>
          </div>
        )}

        {steps.length > 0 && (
          <div className="steps-section">
            <h3>Step-by-step Calculation:</h3>
            <div className="steps-container">
              <table className="steps-table">
                <thead>
                  <tr>
                    <th>Step</th>
                    <th>Digit</th>
                    <th>Operation</th>
                    <th>Running Sum</th>
                  </tr>
                </thead>
                <tbody>
                  {steps.map((step, index) => (
                    <tr key={index}>
                      <td>{step.step}</td>
                      <td className="digit-cell">{step.digit}</td>
                      <td className="operation-cell">{step.operation}</td>
                      <td className="sum-cell">{step.operation.split(' = ')[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="examples-section">
          <h3>Examples:</h3>
          <div className="example-grid">
            <div className="example">
              <h4>Example 1:</h4>
              <p>123 → 1 + 2 + 3 = 6</p>
            </div>
            <div className="example">
              <h4>Example 2:</h4>
              <p>4567 → 4 + 5 + 6 + 7 = 22</p>
            </div>
            <div className="example">
              <h4>Example 3:</h4>
              <p>9876 → 9 + 8 + 7 + 6 = 30</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;