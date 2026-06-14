import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 🔥 ADD THIS

function ExpenseForm({ budget, setBudget, onResult, members, setMembers }) {

  const navigate = useNavigate(); // 🔥 ADD THIS


  const [expenses, setExpenses] = useState([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [smartInput, setSmartInput] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  // ✅ ADD / EDIT EXPENSE
  const addExpense = () => {
    if (!name || !amount || !paidBy) {
      alert("Fill all fields");
      return;
    }

    if (editingIndex !== null) {
      const updated = [...expenses];
      updated[editingIndex] = { name, amount: Number(amount), paidBy };
      setExpenses(updated);
      setEditingIndex(null);
    } else {
      setExpenses([
        ...expenses,
        {
          name,
          amount: Number(amount),
          paidBy
        }
      ]);
    }

    setName("");
    setAmount("");
    setPaidBy("");
  };

  // ✅ DELETE EXPENSE
  const deleteExpense = (index) => {
    const updated = expenses.filter((_, i) => i !== index);
    setExpenses(updated);
  };

  // ✅ EDIT EXPENSE
  const editExpense = (index) => {
    const exp = expenses[index];
    setName(exp.name);
    setAmount(exp.amount);
    setPaidBy(exp.paidBy);
    setEditingIndex(index);
  };

  // ✅ SMART TEXT PARSER
  const processSmartInput = (text) => {
    // Format expected: "500 for food by alice"
    const match = text.toLowerCase().match(/(\d+)\s+for\s+(.+)\s+by\s+(.+)/);
    if (match) {
      const parsedAmount = match[1];
      const parsedName = match[2];
      const parsedPaidBy = match[3].charAt(0).toUpperCase() + match[3].slice(1);
      
      setExpenses([...expenses, { name: parsedName, amount: Number(parsedAmount), paidBy: parsedPaidBy }]);
      setSmartInput("");
    } else {
      alert("Could not understand. Please use format: '500 for food by alice'");
    }
  };

  // ✅ VOICE INPUT
  const handleVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.onstart = () => console.log("Voice listening...");
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSmartInput(transcript);
      processSmartInput(transcript);
    };
    recognition.start();
  };

  // ✅ CALCULATE
  const calculate = async () => {
    if (!members) {
      alert("Enter members");
      return;
    }

    if (expenses.length === 0) {
      alert("Add at least one expense");
      return;
    }

    const res = await fetch("http://localhost:8081/api/expense/calculate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        members: members.split(",").map(m => m.trim()),
        expenses: expenses,
        totalBudget: Number(budget)
      }),
    });

    const data = await res.json();
    onResult(data);
  };

  return (
    <div>

      {/* 💰 Budget */}
      <div className="budget-box">
        <h3>💸 Budget</h3>

        <input
          type="number"
          value={budget}
          placeholder="💸 Enter / Adjust Budget (₹)"
          onChange={(e) => setBudget(Number(e.target.value))}
        />

        <div className="budget-btns">
          <button onClick={() => setBudget(budget + 1000)}>+1000</button>
          <button onClick={() => setBudget(Math.max(0, budget - 1000))}>-1000</button>
        </div>
      </div>

      {/* 👥 Members Display/Input */}
      <div style={{ marginBottom: '15px' }}>
        <p style={{ fontWeight: 'bold' }}>👥 Members</p>
        <input
          placeholder="e.g. Alice, Bob, Charlie"
          value={members}
          onChange={(e) => setMembers(e.target.value)}
          style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
        />
        {!members && <small style={{ color: '#ff4757' }}>Please plan a tour first, or enter members manually to calculate expenses.</small>}
      </div>

      {/* 💸 Smart Voice / Text Add */}
      <div className="smart-add-box" style={{ background: '#f0f8ff', padding: '10px', borderRadius: '8px', marginBottom: '15px' }}>
        <h4>🎙️ Smart Add</h4>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input 
            placeholder="e.g. 500 for food by alice" 
            value={smartInput}
            onChange={(e) => setSmartInput(e.target.value)}
            style={{ flex: 1 }}
          />
          <button className="btn" onClick={() => processSmartInput(smartInput)}>➕ Add</button>
          <button className="btn" style={{ background: '#ff4757' }} onClick={handleVoice}>🎤 Speak</button>
        </div>
      </div>

      {/* 💸 Manual Expense Input */}
      <div className="form-row">
        <input
          placeholder="📝 Expense Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="💰 Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          placeholder="👤 Paid By"
          value={paidBy}
          onChange={(e) => setPaidBy(e.target.value)}
        />
      </div>

      {/* 🔘 Buttons */}
      <div className="form-actions">
        <button className="btn" onClick={addExpense}>
          {editingIndex !== null ? "Update Expense" : "Add Expense"}
        </button>
        <button className="btn" style={{ background: '#2ed573' }} onClick={calculate}>📊 Calculate</button>
      </div>

      {/* 📋 Expense List */}
      <div className="expense-list" style={{ marginTop: '20px' }}>
        <h4>📋 Added Expenses ({expenses.length})</h4>
        {expenses.map((exp, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', background: '#f1f2f6', padding: '8px', borderRadius: '5px', marginBottom: '5px' }}>
            <span><b>{exp.name}</b> - ₹{exp.amount} (Paid by: {exp.paidBy})</span>
            <div>
              <button style={{ marginRight: '5px', cursor: 'pointer' }} onClick={() => editExpense(i)}>✏️</button>
              <button style={{ cursor: 'pointer' }} onClick={() => deleteExpense(i)}>🗑️</button>
            </div>
          </div>
        ))}
      </div>

      {/* 💳 EMI BUTTON (FIXED) */}
      <button onClick={() => navigate("/emi")}>
        💳 Take EMI
      </button>

    </div>
  );
}

export default ExpenseForm;