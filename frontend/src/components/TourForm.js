import React, { useState } from "react";

function TourForm({ onResult }) {

  const [city, setCity] = useState("");
  const [budget, setBudget] = useState("");
  const [members, setMembers] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const membersCount = members ? members.split(',').length : 1;

    const res = await fetch(
      `http://localhost:8081/api/tour?city=${city}&budget=${budget}&members=${membersCount}`
    );

    const data = await res.json();
    data.membersList = members;
    onResult(data);
  };

  return (
    <form onSubmit={handleSubmit}>

      <div className="form-row">

        {/* CITY */}
        <div className="input-group">
          <label>📍 Enter City</label>
          <input 
            placeholder="e.g. Delhi, Mumbai"
            value={city}
            onChange={(e) => setCity(e.target.value)} 
          />
        </div>

        {/* BUDGET */}
        <div className="input-group">
          <label>💰 Enter Budget</label>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="e.g. 50000"
          />
        </div>

        {/* MEMBERS */}
        <div className="input-group">
          <label>👥 Enter Members</label>
          <input
            type="text"
            value={members}
            onChange={(e) => setMembers(e.target.value)}
            placeholder="e.g. Alice, Bob, Charlie"
          />
        </div>

      </div>

      <div className="form-actions">
        <button className="btn-primary">🚀 Plan Tour</button>
      </div>

    </form>
  );
}

export default TourForm;