import React from "react";
import "./Holidays.css";

const Holidays = () => {
  const ownerNumber ="7056179879"; 

  const handleBooking = (propertyName, propertyDetails) => {
    const message = encodeURIComponent(
      `Hello, I am interested in booking the ${propertyName}.\n\n` +
      `Property: ${propertyName}\n` +
      `Details: ${propertyDetails}\n\n` +
      "Please provide more details."
    );

    const whatsappURL = `https://wa.me/${ownerNumber}?text=${message}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="homestays-villas-container">
      <header className="hero-section">
        <h1>Luxury Homestays & Villas</h1>
        <p>Experience the finest stays with world-class comfort.</p>
      </header>

      <section className="properties">
        <div className="property-card">
          <img
            src="https://img.freepik.com/free-photo/photorealistic-wooden-house-with-timber-structure_23-2151302632.jpg?t=st=1742531475~exp=1742535075~hmac=706a49307554de09468fe7e24e5a901257a4f296963568f2c14d6ffc209f1ca8&w=1480"
            alt="Luxury Villa"/>
          <h2>Seaside Villa</h2>
          <p>Experience breathtaking ocean views and premium hospitality.</p>
          <button onClick={() => handleBooking("Seaside Villa", "Experience breathtaking ocean views and premium hospitality.")}>
            Book Now
          </button>
        </div>

        <div className="property-card">
          <img
            src="https://img.freepik.com/free-photo/brown-wooden-house-near-trees-hill_395237-236.jpg?t=st=1742531647~exp=1742535247~hmac=cef4d67688a3571af44e1c76869ad03d9bf1a88028924db10e4ed77a0b1de218&w=1800"
            alt="Mountain Homestay"/>
          <h2>Mountain Retreat</h2>
          <p>Cozy homestay nestled in the mountains for a peaceful escape.</p>
          <button onClick={() => handleBooking("Mountain Retreat", "Cozy homestay nestled in the mountains for a peaceful escape.")}>
            Book Now
          </button>
        </div>

        <div className="property-card">
          <img
            src="https://img.freepik.com/free-photo/swimming-pool_74190-7325.jpg?t=st=1742531773~exp=1742535373~hmac=b2cf7ead6388705ab485b5f681613c368a4117dc1340a4d159045c15e86410dc&w=1480"
            alt="Private Pool Villa"/>
          <h2>Private Pool Villa</h2>
          <p>Luxury redefined with a private pool and premium amenities.</p>
          <button onClick={() => handleBooking("Private Pool Villa", "Luxury redefined with a private pool and premium amenities.")}>
            Book Now
          </button>
        </div>

        <div className="property-card">
          <img
            src="https://img.freepik.com/free-photo/brown-wooden-house-near-trees-hill_395237-236.jpg?t=st=1742531647~exp=1742535247~hmac=cef4d67688a3571af44e1c76869ad03d9bf1a88028924db10e4ed77a0b1de218&w=1800"
            alt="Private Pool Villa"/>
          <h2>Private Pool Villa</h2>
          <p>Luxury redefined with a private pool and premium amenities.</p>
          <button onClick={() => handleBooking("Private Pool Villa", "Luxury redefined with a private pool and premium amenities.")}>
            Book Now
          </button>
        </div>

        <div className="property-card">
          <img
            src="https://img.freepik.com/free-photo/photorealistic-wooden-house-with-timber-structure_23-2151302632.jpg?t=st=1742531475~exp=1742535075~hmac=706a49307554de09468fe7e24e5a901257a4f296963568f2c14d6ffc209f1ca8&w=1480"
            alt="Luxury Villa"/>
          <h2>Seaside Villa</h2>
          <p>Experience breathtaking ocean views and premium hospitality.</p>
          <button onClick={() => handleBooking("Seaside Villa", "Experience breathtaking ocean views and premium hospitality.")}>
            Book Now
          </button>
        </div>

        
        <div className="property-card">
          <img
            src="https://img.freepik.com/free-photo/brown-wooden-house-near-trees-hill_395237-236.jpg?t=st=1742531647~exp=1742535247~hmac=cef4d67688a3571af44e1c76869ad03d9bf1a88028924db10e4ed77a0b1de218&w=1800"
            alt="Private Pool Villa"/>
          <h2>Private Pool Villa</h2>
          <p>Luxury redefined with a private pool and premium amenities.</p>
          <button onClick={() => handleBooking("Private Pool Villa", "Luxury redefined with a private pool and premium amenities.")}>
            Book Now
          </button>
        </div>
     
      </section>
    </div>
  );
};

export default Holidays;
