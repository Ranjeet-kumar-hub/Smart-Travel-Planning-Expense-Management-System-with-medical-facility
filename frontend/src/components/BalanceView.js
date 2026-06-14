import React from "react";

function BalanceView({ result }) {

  if (!result) return null;

  const alerts = result?.alerts || [];
  const balances = result?.balances || {};

  return (
    <div className="card">

      <h3>📊 Budget Summary</h3>

      <p>Total Budget: ₹{result.totalBudget || 0}</p>
      <p>Total Expense: ₹{result.totalExpense || 0}</p>

      <p>
        Available Balance:{" "}
        <span className={result.availableBalance >= 0 ? "green" : "red"}>
          ₹{result.availableBalance || 0}
        </span>
      </p>

      <hr />

      <p>Per Person: ₹{result.perPerson || 0}</p>

      <h4>💰 Balances</h4>
      {Object.entries(balances).map(([name, value]) => (
        <div key={name}>
          {name}:{" "}
          <span className={value >= 0 ? "green" : "red"}>
            ₹{value}
          </span>
        </div>
      ))}

      <h4>🚨 Alerts</h4>
      {alerts.length === 0 ? (
        <p>No alerts ✅</p>
      ) : (
        alerts.map((a, i) => <div key={i}>{a}</div>)
      )}

    </div>
  );
}

export default BalanceView;