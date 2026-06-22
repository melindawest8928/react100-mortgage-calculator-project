import "./App.css";
import { useState } from "react";

function App() {
  // Add your code here

  //states
  const [balance, setBalance] = useState("");
  const [rate, setRate] = useState("");
  const [term, setTerm] = useState(30);
  const [payment, setPayment] = useState("");

  //math for the calculation of the function
  function calculate(balance, rate, term) {
    let P = Number(balance);
    let r = Number(rate) / 100 / 12;
    let n = Number(term) * 12;
    let M = (P * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);

    setPayment(`$${M.toFixed(2)} is your payment`);
  }
  return (
    //wraps calculator in a div for styling
    <div className="calculator">
      <>
        <h1>Mortgage Calculator</h1>

        <label>Loan Balance</label>

        <input
          data-testid="balance"
          type="number"
          value={balance}
          onChange={(event) => setBalance(event.target.value)}
        />

        <label>Interest Rate (%)</label>

        <input
          data-testid="rate"
          type="number"
          step="0.01"
          value={rate}
          onChange={(event) => setRate(event.target.value)}
        />

        <label>Loan Term (years)</label>

        <select
          data-testid="term"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
        >
          <option value="15">15</option>
          <option value="30">30</option>
        </select>

        <button
          data-testid="submit"
          onClick={() => calculate(balance, rate, term)}
        >
          Calculate
        </button>

        <div id="output" data-testid="output">
          {payment}
        </div>
      </>
    </div>
  );
}

export default App;
