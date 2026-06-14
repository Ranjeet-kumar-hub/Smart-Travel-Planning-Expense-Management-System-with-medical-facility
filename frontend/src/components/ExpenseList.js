import React from "react";

function ExpenseList({ expenses }) {
  return (
    <div className="card">
      <h3>📋 Expenses</h3>
      {expenses.map((e, i) => (
        <div key={i}>
          {e.name} - ₹{e.amount} (Paid by {e.paidBy})
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;