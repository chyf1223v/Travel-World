import React from "react";
import "./Forex.css";

const Forex = () => {
  return (
    <div className="forex-container">
      <h1 className="forex-title">Forex Card & Currency</h1>
      <p className="forex-description">
        Get the best exchange rates for your travels. Secure, convenient, and widely accepted worldwide.
      </p>
      <div className="forex-content">
        <div className="forex-box">
          <h2>Forex Card</h2>
          <p>
            Load multiple currencies, enjoy zero forex markup, and make seamless transactions during your trip.
          </p>
          <button className="forex-btn">Learn More</button>
        </div>
        <div className="forex-box">
          <h2>Foreign Currency</h2>
          <p>
            Get cash in the currency of your destination at the best rates with minimal processing time.
          </p>
          <button className="forex-btn">Get Rates</button>
        </div>
      </div>
    </div>
  );
};

export default Forex;
