import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function EmiPage({ setBudget }) {

  const navigate = useNavigate();

  const [loan, setLoan] = useState("");
  const [months, setMonths] = useState(6);
  const [income, setIncome] = useState("");
  const [creditScore, setCreditScore] = useState("");
  const [result, setResult] = useState(null);

  const applyEmi = async () => {
    const res = await fetch("http://localhost:8081/api/emi/process", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        loanAmount: Number(loan),
        months: Number(months),
        monthlyIncome: Number(income),
        creditScore: Number(creditScore)
      })
    });

    const data = await res.json();
    setResult(data);
  };

  const confirmEmi = () => {
    setBudget(prev => prev + Number(loan));

    const history = JSON.parse(localStorage.getItem("emiHistory")) || [];

    history.push({
      loan,
      months,
      date: new Date().toLocaleString()
    });

    localStorage.setItem("emiHistory", JSON.stringify(history));

    alert("🎉 EMI Added to Budget!");
    navigate("/");
  };

  return (
    <div className="container">

      <h2>💳 EMI Loan System</h2>

      {/* 🔥 NEW INFO BOX */}
      <div className="card" style={{ background: "#eef5ff" }}>
        <h3>📌 EMI Approval Rules</h3>

        <ul>
          <li>✔ Credit Score must be <b>600+</b></li>
          <li>✔ Monthly Income should be <b>greater than EMI</b></li>
          <li>✔ Loan Duration: <b>6 to 24 months</b></li>
          <li>✔ Interest depends on credit score</li>
        </ul>
      </div>

      <div className="card">

        <input 
          placeholder="💰 Loan Amount ₹" 
          onChange={(e) => setLoan(e.target.value)} 
        />

        <input 
          placeholder="📅 Months (6 - 24)" 
          value={months} 
          onChange={(e) => setMonths(e.target.value)} 
        />

        <input 
          placeholder="💼 Monthly Income ₹" 
          onChange={(e) => setIncome(e.target.value)} 
        />

        <input 
          placeholder="📊 Credit Score (300 - 900)" 
          onChange={(e) => setCreditScore(e.target.value)} 
        />

        <button onClick={applyEmi}>Apply EMI</button>

      </div>

      {result && (
        <div className="card">

          <h3>{result.message}</h3>

          {result.approved ? (
            <>
              <p>Interest: {result.interestRate}%</p>
              <p>EMI: ₹{result.emi.toFixed(2)}</p>
              <p>Total Interest: ₹{result.totalInterest.toFixed(2)}</p>
              <p>Total Payable: ₹{result.totalPayable.toFixed(2)}</p>

              <button onClick={confirmEmi}>
                ✅ Confirm EMI
              </button>
            </>
          ) : (
            <p style={{ color: "red" }}>❌ Loan Rejected</p>
          )}

        </div>
      )}

      <button onClick={() => navigate("/")}>
        ⬅ Back
      </button>

    </div>
  );
}

export default EmiPage;