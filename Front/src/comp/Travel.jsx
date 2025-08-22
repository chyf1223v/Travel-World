import React from "react";
import "./Travel.css";

const Travel = () => {
  return (
    <>
       <div className="insurance-container">
      <h1 className="insurance-title">Travel Insurance</h1>
      <p className="insurance-description">
        Stay protected on your travels with our comprehensive travel insurance plans.
      </p>
      <div className="insurance-content">
        <div className="insurance-box">
          <h2>Medical Coverage</h2>
          <p>Get emergency medical assistance and coverage during your trip.</p>
          <button className="insurance-btn">Learn More</button>
        </div>
        <div className="insurance-box">
          <h2>Trip Protection</h2>
          <p>Cover trip cancellations, delays, and unexpected emergencies.</p>
          <button className="insurance-btn">Get a Quote</button>
        </div>
        <div className="insurance-box">
          <h2>Baggage Insurance</h2>
          <p>Protect your luggage from loss, damage, or theft during travel.</p>
          <button className="insurance-btn">Check Plans</button>
        </div>
      </div>
    </div>

 
    </>
 
  );
};

export default Travel;
