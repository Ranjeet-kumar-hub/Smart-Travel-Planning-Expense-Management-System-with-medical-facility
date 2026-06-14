import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function MedicalHelp() {
  const navigate = useNavigate();
  const [city, setCity] = useState("");
  const [hospitals, setHospitals] = useState([]);
  const [emergencyContact, setEmergencyContact] = useState("112");

  const searchHospitals = () => {
    if (!city) {
      alert("Please enter a city");
      return;
    }
    // Mock data for hospitals
    const mockData = {
      delhi: [
        { name: "AIIMS New Delhi", rating: 4.8, distance: "2 km", phone: "011-26588500" },
        { name: "Safdarjung Hospital", rating: 4.2, distance: "3.5 km", phone: "011-26165060" },
        { name: "Apollo Hospital", rating: 4.5, distance: "8 km", phone: "1066" }
      ],
      mumbai: [
        { name: "KEM Hospital", rating: 4.3, distance: "4 km", phone: "022-24107000" },
        { name: "Lilavati Hospital", rating: 4.6, distance: "6 km", phone: "022-26751000" }
      ]
    };

    const results = mockData[city.toLowerCase()] || [
      { name: "City General Hospital", rating: 4.0, distance: "5 km", phone: "102" },
      { name: "Metro Care Clinic", rating: 4.1, distance: "7 km", phone: "108" }
    ];
    setHospitals(results);
  };

  return (
    <div className="container" style={{ padding: '20px' }}>
      <button className="btn" style={{ background: '#576574', marginBottom: '20px' }} onClick={() => navigate("/")}>
        ⬅️ Back to Home
      </button>

      <div className="card">
        <h2 style={{ color: '#ff4757' }}>🚑 Emergency Medical Help</h2>
        
        <div style={{ background: '#ff6b81', color: 'white', padding: '15px', borderRadius: '10px', textAlign: 'center', marginBottom: '20px' }}>
          <h3>National Emergency Number: {emergencyContact}</h3>
          <p>Tap to call directly from your mobile</p>
          <a href={`tel:${emergencyContact}`} className="btn" style={{ background: 'white', color: '#ff4757', textDecoration: 'none', display: 'inline-block' }}>
            📞 CALL NOW
          </a>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <input 
            type="text" 
            placeholder="Enter your current city" 
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={{ flex: 1 }}
          />
          <button className="btn" style={{ background: '#2ed573' }} onClick={searchHospitals}>
            Search Hospitals
          </button>
        </div>

        {hospitals.length > 0 && (
          <div>
            <h3>🏥 Nearby Hospitals</h3>
            <div style={{ display: 'grid', gap: '15px' }}>
              {hospitals.map((h, i) => (
                <div key={i} style={{ background: '#f1f2f6', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ margin: '0 0 5px 0' }}>{h.name}</h4>
                    <p style={{ margin: 0, fontSize: '14px', color: '#576574' }}>⭐ {h.rating} | 📍 {h.distance}</p>
                  </div>
                  <a href={`tel:${h.phone}`} className="btn" style={{ textDecoration: 'none', background: '#1e90ff' }}>📞 {h.phone}</a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MedicalHelp;
