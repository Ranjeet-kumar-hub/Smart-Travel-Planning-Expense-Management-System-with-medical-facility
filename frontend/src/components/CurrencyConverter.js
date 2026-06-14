import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CurrencyConverter() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [result, setResult] = useState(null);

  // Hardcoded rates for demo purposes, mapping common currencies to INR base
  const rates = {
    USD: 83.5,
    EUR: 89.2,
    GBP: 104.5,
    AED: 22.7,
    SGD: 61.3,
    AUD: 54.8,
    CAD: 60.5,
    INR: 1
  };

  const convert = () => {
    if (!amount) return;
    
    // Convert from -> INR -> To
    const amountInINR = Number(amount) * rates[fromCurrency];
    const convertedAmount = amountInINR / rates[toCurrency];
    
    setResult(convertedAmount.toFixed(2));
  };

  return (
    <div className="container" style={{ padding: '20px' }}>
      <button className="btn" style={{ background: '#576574', marginBottom: '20px' }} onClick={() => navigate("/")}>
        ⬅️ Back to Home
      </button>

      <div className="card" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h2 style={{ color: '#2ed573' }}>💱 Currency Converter</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label>Amount</label>
            <input 
              type="number" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              placeholder="Enter amount" 
              style={{ width: '100%', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '15px' }}>
            <div style={{ flex: 1 }}>
              <label>From</label>
              <select 
                value={fromCurrency} 
                onChange={(e) => setFromCurrency(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '5px' }}
              >
                {Object.keys(rates).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            
            <div style={{ flex: 1 }}>
              <label>To</label>
              <select 
                value={toCurrency} 
                onChange={(e) => setToCurrency(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '5px' }}
              >
                {Object.keys(rates).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <button className="btn" style={{ background: '#2ed573', marginTop: '10px' }} onClick={convert}>
            Convert
          </button>
        </div>

        {result !== null && (
          <div style={{ marginTop: '20px', padding: '15px', background: '#f1f2f6', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ margin: 0, color: '#2f3542' }}>
              {amount} {fromCurrency} = <span style={{ color: '#2ed573', fontSize: '28px' }}>{result} {toCurrency}</span>
            </h3>
          </div>
        )}
      </div>
    </div>
  );
}

export default CurrencyConverter;
