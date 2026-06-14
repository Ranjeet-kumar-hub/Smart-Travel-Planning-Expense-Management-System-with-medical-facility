import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function RestaurantBooking() {
  const navigate = useNavigate();
  const location = useLocation();
  const { restaurantName, city } = location.state || { restaurantName: "", city: "" };

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [booked, setBooked] = useState(false);

  const handleBooking = (e) => {
    e.preventDefault();
    if (!date || !time || !name || !phone) {
      alert("Please fill in all details to confirm your booking.");
      return;
    }
    setBooked(true);

    // Auto-open WhatsApp with the confirmation message
    const message = `Booking Confirmed! 🎉\nYour table at ${restaurantName || "the restaurant"} in ${city} is confirmed.\n📅 ${date} | ⏰ ${time} | 👥 ${guests} Guests.\nThank you for using Tour Buddy!`;
    const whatsappLink = `https://wa.me/91${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappLink, '_blank');
  };

  if (booked) {
    return (
      <div className="container" style={{ padding: '20px', textAlign: 'center' }}>
        <div className="card" style={{ maxWidth: '500px', margin: '0 auto', background: '#d1ccc0' }}>
          <h2 style={{ color: '#2ed573' }}>🎉 Booking Confirmed!</h2>
          <p>Your table at <b>{restaurantName || "the restaurant"}</b> in {city} is confirmed.</p>
          <p>📅 {date} | ⏰ {time} | 👥 {guests} Guests</p>
          <p>We've opened WhatsApp to send your confirmation message! If it didn't open, your table is still booked successfully.</p>
          
          <button className="btn" style={{ marginTop: '20px', background: '#576574' }} onClick={() => navigate("/")}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '20px' }}>
      <button className="btn" style={{ background: '#576574', marginBottom: '20px' }} onClick={() => navigate("/")}>
        ⬅️ Back to Tour
      </button>

      <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ color: '#ff4757', marginBottom: '5px' }}>🍽️ Reserve a Table</h2>
        <h3 style={{ margin: '0 0 20px 0', color: '#2f3542' }}>{restaurantName ? `${restaurantName}, ${city}` : "Restaurant Booking"}</h3>
        
        <form onSubmit={handleBooking} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          <div style={{ display: 'flex', gap: '15px' }}>
            <div style={{ flex: 1 }}>
              <label>Date</label>
              <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ width: '100%', boxSizing: 'border-box' }} />
            </div>
            <div style={{ flex: 1 }}>
              <label>Time</label>
              <input type="time" value={time} onChange={e => setTime(e.target.value)} style={{ width: '100%', boxSizing: 'border-box' }} />
            </div>
            <div style={{ flex: 1 }}>
              <label>Guests</label>
              <input type="number" min="1" max="20" value={guests} onChange={e => setGuests(e.target.value)} style={{ width: '100%', boxSizing: 'border-box' }} />
            </div>
          </div>

          <div>
            <label>Full Name</label>
            <input type="text" placeholder="e.g. John Doe" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', boxSizing: 'border-box' }} />
          </div>

          <div>
            <label>Phone Number</label>
            <input type="tel" placeholder="e.g. 9876543210" value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', boxSizing: 'border-box' }} />
          </div>

          <button type="submit" className="btn" style={{ background: '#ff4757', marginTop: '10px', fontSize: '18px', padding: '12px' }}>
            Confirm Reservation
          </button>
        </form>
      </div>
    </div>
  );
}

export default RestaurantBooking;
