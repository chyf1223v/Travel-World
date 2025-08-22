import React from "react";
import "./Holiday.css";

const Holiday = () => {
  return (
    <div className="holiday-container">
      <div className="holiday-content">
        <img
          src="https://img.freepik.com/free-photo/brown-wooden-house-near-trees-hill_395237-236.jpg?t=st=1742531647~exp=1742535247~hmac=cef4d67688a3571af44e1c76869ad03d9bf1a88028924db10e4ed77a0b1de218&w=1800"
          alt="Luxury Holiday Destination"
          className="holiday-image"
        />
        <div className="holiday-text">
          <h2>Luxury Holiday Packages</h2>
          <p>
            Experience the ultimate in luxury and relaxation with our exclusive holiday packages.
            Indulge in five-star accommodations, breathtaking destinations, and personalized services.
            Your dream vacation awaits—let us make it extraordinary for you.
          </p>
          <button className="book-now">Book Now</button>
        </div>
      </div>
    </div>
  );
};

export default Holiday;
