import React, { useState, useEffect } from "react";
import TourForm from "./components/TourForm";
import ExpenseForm from "./components/ExpenseForm";
import BalanceView from "./components/BalanceView";
import EmiPage from "./emi/EmiPage";
import MedicalHelp from "./components/MedicalHelp";
import HotelBooking from "./components/HotelBooking";
import CurrencyConverter from "./components/CurrencyConverter";
import RestaurantBooking from "./components/RestaurantBooking";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

import "./App.css";

function App() {

  const [tourData, setTourData] = useState(null);
  const [expenseResult, setExpenseResult] = useState(null);
  const [currentBudget, setCurrentBudget] = useState(0);
  const [membersList, setMembersList] = useState("");

  // LOAD SAVED BUDGET
  useEffect(() => {
    const savedBudget = localStorage.getItem("budget");
    if (savedBudget) setCurrentBudget(Number(savedBudget));
  }, []);

  // SAVE BUDGET
  useEffect(() => {
    localStorage.setItem("budget", currentBudget);
  }, [currentBudget]);

  return (
    <Router>

      <Routes>

        {/* 🏠 MAIN PAGE */}
        <Route path="/" element={

          <div className="container">

            <h1 className="title">🌍 Smart-Travel-Planning-and-Expense-Management-System-with-Medical-Assistance</h1>

            {/* 🚀 QUICK LINKS TO NEW FEATURES */}
            <div className="card" style={{ display: 'flex', gap: '15px', justifyContent: 'center', background: '#f8f9fa', flexWrap: 'wrap' }}>
              <Link to="/medical" className="btn" style={{ background: '#ff4757', textDecoration: 'none' }}>🚑 Medical Help</Link>
              <Link to="/currency" className="btn" style={{ background: '#2ed573', textDecoration: 'none', color: '#fff' }}>💱 Currency Converter</Link>
            </div>

            {/* ✈️ TOUR */}
            <div className="card">
              <h2>✈️ Plan Your Tour</h2>

              <TourForm 
                onResult={(data) => {
                  setTourData(data);
                  setCurrentBudget(data.totalBudget);
                  if(data.membersList) setMembersList(data.membersList);
                }} 
              />
            </div>

            {/* 📍 FULL RESULT UI (IMPORTANT FIX) */}
            {tourData && (
              <div className="card">

                <h3 className="city-header">
                  📍 {tourData.city} | Budget ₹{currentBudget}
                </h3>
                
                {/* 🏨 HOTEL LINK NOW IN TOUR SECTION */}
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                  <Link to="/hotel" state={{ city: tourData.city }} className="btn" style={{ background: '#1e90ff', textDecoration: 'none', display: 'inline-block' }}>
                    🏨 Find Hotels in {tourData.city}
                  </Link>
                </div>

                <Section title="🍽 Restaurants" items={tourData.restaurants} type="restaurant" city={tourData.city} />
                <Section title="☕ Cafes" items={tourData.cafes} type="cafe" city={tourData.city} />
                <Section title="🏬 Malls" items={tourData.malls} type="mall" city={tourData.city} />
                <Section title="🏞 Tourist Places" items={tourData.touristPlaces} type="tourist" city={tourData.city} />

              </div>
            )}

            {/* 💰 EXPENSE */}
            <div className="card">
              <h2>💰 Expense Tracker</h2>

              <ExpenseForm 
                budget={currentBudget}
                setBudget={setCurrentBudget}
                onResult={setExpenseResult}
                members={membersList}
                setMembers={setMembersList}
              />
            </div>

            {/* 📊 SUMMARY */}
            <div className="card">
              <BalanceView result={expenseResult} />
            </div>

          </div>
        } />

        {/* 💳 EMI PAGE */}
        <Route path="/emi" element={
          <EmiPage setBudget={setCurrentBudget} />
        } />

        {/* 🚑 MEDICAL HELP PAGE */}
        <Route path="/medical" element={<MedicalHelp />} />

        {/* 🏨 HOTEL BOOKING PAGE */}
        <Route path="/hotel" element={<HotelBooking />} />

        {/* 💱 CURRENCY CONVERTER PAGE */}
        <Route path="/currency" element={<CurrencyConverter />} />

        {/* 🍽️ RESTAURANT BOOKING PAGE */}
        <Route path="/restaurant-book" element={<RestaurantBooking />} />

      </Routes>

    </Router>
  );
}

export default App;





/* ========================= */
/* 🔥 SECTION COMPONENT BACK */
/* ========================= */

function Section({ title, items, type, city }) {
  const navigate = useNavigate();

  const sectionClass = {
    restaurant: "restaurant-section",
    cafe: "cafe-section",
    mall: "mall-section",
    tourist: "tourist-section"
  };

  const getImageUrl = (type, index, city) => {
    const keyword = type === "tourist" ? "landmark" : type;
    const safeCity = city ? encodeURIComponent(city) : "city";
    // Using pollinations.ai for 100% reliable, context-aware image generation!
    return `https://image.pollinations.ai/prompt/${safeCity}%20${keyword}%20realistic%20view?width=400&height=300&nologo=true&seed=${index}`;
  };

  return (
    <div className={`${sectionClass[type]} section-hover`} style={{ marginBottom: '30px' }}>

      <h3>{title}</h3>

      <div className="grid" style={{ display: 'flex', gap: '15px', overflowX: 'auto', paddingBottom: '10px' }}>
        {items && items.length > 0 ? (
          items.map((item, i) => (
            <div className="place-card" key={i} style={{ minWidth: '250px', background: '#fff', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              
              {/* IMAGE FOR PLACE */}
              {item.imageUrl ? (
                <img src={item.imageUrl} alt={item.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
              ) : (
                <img src={getImageUrl(type, i, city)} alt={item.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
              )}
              
              <div style={{ padding: '15px' }}>
                <h4 style={{ margin: '0 0 10px 0' }}>{item.name}</h4>
                <p style={{ margin: '0 0 5px 0', color: '#576574' }}>₹{item.minPrice} - ₹{item.maxPrice}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="rating" style={{ background: '#ffa502', color: 'white', padding: '3px 8px', borderRadius: '12px', fontSize: '12px' }}>
                    ⭐ {item.rating.toFixed(1)}
                  </span>
                  
                  {type === "restaurant" && (
                    <button 
                      onClick={() => navigate("/restaurant-book", { state: { restaurantName: item.name, city: city } })}
                      style={{ background: '#ff4757', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
                    >
                      Book Table
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No data available</p>
        )}
      </div>

    </div>
  );
}