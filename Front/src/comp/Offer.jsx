import React from 'react'
import './Offer.css'

const Offer = () => {
  const [activeTab, setActiveTab] = useState("all");

  
  const tabs = [
    { id: "all", label: "All Offers" },
    { id: "flights", label: "Flights" },
    { id: "hotels", label: "Hotels" },
    { id: "holidays", label: "Holidays" },
    { id: "trains", label: "Trains" },
    { id: "cabs", label: "Cabs" },
    { id: "bank", label: "Bank Offers" },
  ];

const offersByTab = {
    all: [
      {
        id: 1,
        title: "Grab FLAT 17% OFF* at Oyo Hotels",
        description: "on select properties!",
        image: "oyo-logo.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 2,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 3,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 4,
        title: "FLAT 15% OFF*",
        description: "on International Hotels!",
        image: "couple-travel.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 5,
        title: "Grab Up to ₹4000 OFF*",
        description: "on Flights, Hotels, Holiday Packages, Buses & Cabs",
        image: "icici-bank.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 6,
        title: "Grab Up to ₹4000 OFF*",
        description: "on Flights, Hotels, Holiday Packages, Buses & Cabs",
        image: "icici-bank.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
    ],
    flights: [
      {
        id: 1,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 2,
        title: "Grab Up to ₹4000 OFF*",
        description: "on Flights, Hotels, Holiday Packages, Buses & Cabs",
        image: "icici-bank.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 3,
        title: "Grab Up to ₹4000 OFF*",
        description: "on Flights, Hotels, Holiday Packages, Buses & Cabs",
        image: "icici-bank.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 4,
        title: "Grab Up to ₹4000 OFF*",
        description: "on Flights, Hotels, Holiday Packages, Buses & Cabs",
        image: "icici-bank.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 5,
        title: "Grab Up to ₹4000 OFF*",
        description: "on Flights, Hotels, Holiday Packages, Buses & Cabs",
        image: "icici-bank.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 6,
        title: "Grab Up to ₹4000 OFF*",
        description: "on Flights, Hotels, Holiday Packages, Buses & Cabs",
        image: "icici-bank.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
    ],
    hotels: [
      {
        id: 1,
        title: "Grab FLAT 17% OFF* at Oyo Hotels",
        description: "on select properties!",
        image: "oyo-logo.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 2,
        title: "Grab FLAT 17% OFF* at Oyo Hotels",
        description: "on select properties!",
        image: "oyo-logo.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 3,
        title: "Grab FLAT 17% OFF* at Oyo Hotels",
        description: "on select properties!",
        image: "oyo-logo.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 4,
        title: "Grab FLAT 17% OFF* at Oyo Hotels",
        description: "on select properties!",
        image: "oyo-logo.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 5,
        title: "Grab FLAT 17% OFF* at Oyo Hotels",
        description: "on select properties!",
        image: "oyo-logo.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 6,
        title: "Grab FLAT 17% OFF* at Oyo Hotels",
        description: "on select properties!",
        image: "oyo-logo.jpg",
        cta: "BOOK NOW",
        disclaimer: "T&C'S APPLY",
      },
    ],
    holidays: [
      {
        id: 1,
        title: "Say Yes to Travel",
        description: "on RuPay Cards",
        image: "rupay.jpg",
        cta: "Expires 31 Mar 25",
        disclaimer: "",
      },
      {
        id: 2,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 3,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 4,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 5,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 6,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
    ],
    trains: [
      {
        id: 1,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 2,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 3,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 4,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 5,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 6,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
    ],
    cabs: [
      {
        id: 1,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 2,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 3,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 4,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 5,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 6,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
    ],
    bank: [
      {
        id: 1,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 2,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 3,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 4,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 5,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
      {
        id: 6,
        title: "Up to 25% OFF* + Additional Savings on EMI",
        description: "for flights, hotels, holiday packages, cabs & buses.",
        image: "axis-bank.jpg",
        cta: "VIEW DETAILS",
        disclaimer: "T&C'S APPLY",
      },
    ],
  };

  const getCurrentOffers = () => {
    return offersByTab[activeTab] || offersByTab.all;
  };
  
  
    
  return (
    <>
        <div className="offers-container">
        <div className="offers-header">
          <h2 className="offers-title">Offers</h2>
        </div>

        <div className="tabs-container">
          <div className="tabs-list">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-button ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="offers-grid">
          {getCurrentOffers().map((offer) => (
            <div key={offer.id} className="offer-card">
              <div className="offer-content">
                <div className="offer-image">
                  <img src={`/api/placeholder/240/160`} alt={offer.title} />
                </div>
                <div className="offer-details">
                  <h3 className="offer-title">{offer.title}</h3>
                  <p className="offer-description">{offer.description}</p>
                </div>
              </div>
              <div className="offer-footer">
                <span className="offer-disclaimer">{offer.disclaimer}</span>
                {offer.cta && (
                  <button className="offer-cta">{offer.cta}</button>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="div1">
          <button className="btndiv">VIEW ALL</button>
        </div>
      </div>

      {/*  */}

      <FlightBooking />
    </>
  );
};




export default Offer



