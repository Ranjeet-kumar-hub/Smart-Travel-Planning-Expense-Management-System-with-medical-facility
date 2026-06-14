import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function HotelBooking() {
  const navigate = useNavigate();
  const location = useLocation();
  const [city, setCity] = useState(location.state?.city || "");
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    if(city) {
      searchHotels();
    }
  }, []);

  const searchHotels = () => {
    if (!city) {
      alert("Please enter a destination city");
      return;
    }
    
    // Mock hotel data
    const mockData = {
      delhi: [
        { name: "Taj Palace", price: 8500, rating: 4.8, type: "Luxury", amenities: ["Pool", "Spa", "Free WiFi"] },
        { name: "Holiday Inn", price: 4200, rating: 4.2, type: "Mid-range", amenities: ["Breakfast", "Free WiFi"] },
        { name: "Backpacker Panda", price: 800, rating: 4.0, type: "Hostel", amenities: ["Bunk Beds", "Common Area"] }
      ],
      mumbai: [
        { name: "The Taj Mahal Palace", price: 12000, rating: 4.9, type: "Luxury", amenities: ["Sea View", "Pool", "Spa"] },
        { name: "Ibis Mumbai", price: 3500, rating: 4.1, type: "Budget", amenities: ["Free WiFi", "Breakfast"] }
      ]
    };

    const results = mockData[city.toLowerCase()] || [
      { name: "Grand " + city + " Hotel", price: 5000, rating: 4.4, type: "Luxury", amenities: ["Pool", "WiFi"] },
      { name: "Comfort Inn", price: 2500, rating: 3.9, type: "Mid-range", amenities: ["WiFi"] },
      { name: "Budget Stay " + city, price: 1000, rating: 3.5, type: "Budget", amenities: ["Basic Setup"] }
    ];
    setHotels(results);
  };

  return (
    <div className="container" style={{ padding: '20px' }}>
      <button className="btn" style={{ background: '#576574', marginBottom: '20px' }} onClick={() => navigate("/")}>
        ⬅️ Back to Home
      </button>

      <div className="card">
        <h2 style={{ color: '#1e90ff' }}>🏨 Hotel Booking</h2>
        
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <input 
            type="text" 
            placeholder="Enter destination city" 
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={{ flex: 1 }}
          />
          <button className="btn" style={{ background: '#1e90ff' }} onClick={searchHotels}>
            🔍 Search Hotels
          </button>
        </div>

        {hotels.length > 0 && (
          <div>
            <h3>Available Stays in {city.charAt(0).toUpperCase() + city.slice(1)}</h3>
            <div style={{ display: 'grid', gap: '15px' }}>
              {hotels.map((h, i) => (
                <div key={i} style={{ border: '1px solid #dfe4ea', padding: '15px', borderRadius: '8px', display: 'flex', gap: '15px', alignItems: 'center' }}>
                  
                  {/* HOTEL IMAGE */}
                  <img 
                    src={`https://image.pollinations.ai/prompt/${city ? encodeURIComponent(city) : 'city'}%20hotel%20room%20luxury?width=400&height=300&nologo=true&seed=${i}`} 
                    alt={h.name} 
                    style={{ width: '150px', height: '120px', objectFit: 'cover', borderRadius: '8px' }} 
                  />

                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: '0 0 5px 0' }}>{h.name}</h4>
                    <span style={{ display: 'inline-block', background: '#f1f2f6', padding: '3px 8px', borderRadius: '12px', fontSize: '12px', marginBottom: '10px' }}>
                      {h.type}
                    </span>
                    <p style={{ margin: 0, fontSize: '14px', color: '#576574' }}>⭐ {h.rating} | {h.amenities.join(" • ")}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <h3 style={{ margin: '0 0 10px 0', color: '#2ed573' }}>₹{h.price} <span style={{ fontSize: '12px', color: '#576574' }}>/night</span></h3>
                    <button className="btn" style={{ background: '#ffa502', padding: '8px 15px' }}>Book Now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default HotelBooking;
