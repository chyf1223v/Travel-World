import React, { useRef } from "react";
import "./LuxuryHt.css";




const cities = [
  { name: "New Delhi, India", image: "https://cf.bstatic.com/xdata/images/city/600x600/684730.jpg?k=e37b93d88c1fe12e827f10c9d6909a1def7349be2c68df5de885deaa4bc01ee3&o=" },
  { name: "Bangalore, India", image: "https://cf.bstatic.com/xdata/images/city/600x600/971346.jpg?k=40eeb583a755f2835f4dcb6900cdeba2a46dc9d50e64f2aa04206f5f6fce5671&o=" },
  { name: "Mumbai, India", image: "https://cf.bstatic.com/xdata/images/city/600x600/684940.jpg?k=f8eb21b5c72289407585cef7ff7cfc99798ac9238398d7b27c6929ad6c54f78a&o=" },
];

const deals = [
  {
    id: 1,
    image: "https://cf.bstatic.com/xdata/images/hotel/square240/497666467.jpg?k=46d1627255fdf0b82811cb2c7f0a4647e503479faea54f3fe18b17e3c5ddf70e&o=",
    title: "New Delhi YMCA  Hostel",
    location: "New Delhi, India",
    rating: 7.5,
    reviews: "1,659 reviews",
    oldPrice: "₹9,310",
    newPrice: "₹8,379",
  },
  {
    id: 2,
    image: "https://cf.bstatic.com/xdata/images/hotel/square240/521247385.jpg?k=27b17f81d9295c193029a27eab158b391d436088c084a252564b31bce6349d8c&o=",
    title: "The Lalit Jaipur",
    location: "Jaipur, India",
    rating: 7.0,
    reviews: "404 reviews",
    oldPrice: "₹16,499",
    newPrice: "₹14,849",
  },
  {
    id: 3,
    image: "https://cf.bstatic.com/xdata/images/hotel/square240/647876056.jpg?k=7abd5789d334d3ebdb36ec910158e29dcb71a7caf99cdc54de77dfc8438e29ce&o=",
    title: "Royale Vacation-Marina",
    location: "Dubai, United Arab",
    rating: 8.9,
    reviews: "169 reviews",
    oldPrice: "₹24,578",
    newPrice: "₹22,612",
  },
  {
    id: 4,
    image: "https://cf.bstatic.com/xdata/images/hotel/square240/99398198.jpg?k=e0c723c86a6859bf9076185cdc198ea701af1db1a31bb7622f438f0e23abcf1b&o=",
    title: "Southwest Inn - Hotel",
    location: "New Delhi, India",
    rating: 7.6,
    reviews: "396 reviews",
    oldPrice: "₹10,528",
    newPrice: "₹5,054",
  },
  {
    id: 5,
    image: "https://cf.bstatic.com/xdata/images/hotel/square240/228103825.jpg?k=b24640165a10de7d09d561cd02cdba4f8d7fb8a6e99dba50abed70006b9f7124&o=",
    title: "Everest View Resort",
    location: "Kathmandu, Nepal",
    rating: 9.1,
    reviews: "212 reviews",
    oldPrice: "₹18,999",
    newPrice: "₹16,799",
  },
  {
    id: 6,
    image: "https://cf.bstatic.com/xdata/images/hotel/square240/650725598.jpg?k=6aea0145f0de753d05d57618bbbcc3a9d0d74f63ab14f929688238dd39e2d97e&o=",
    title: "Serene Spa Retreat",
    location: "Goa, India",
    rating: 8.5,
    reviews: "321 reviews",
    oldPrice: "₹12,999",
    newPrice: "₹10,499",
  },
];

const flights = [
    { city: "Chennai", via: "Delhi, Mumbai, Coimbatore, Madurai", img: "https://cf.bstatic.com/xdata/images/hotel/square240/521247385.jpg?k=27b17f81d9295c193029a27eab158b391d436088c084a252564b31bce6349d8c&o=" },
    { city: "Hyderabad", via: "Chennai, Mumbai, Bangalore, Delhi", img: "https://cf.bstatic.com/xdata/images/hotel/square240/521247385.jpg?k=27b17f81d9295c193029a27eab158b391d436088c084a252564b31bce6349d8c&o=" },
    { city: "Kolkata", via: "Delhi, Mumbai, Bangalore, Pune", img: "https://cf.bstatic.com/xdata/images/hotel/square240/521247385.jpg?k=27b17f81d9295c193029a27eab158b391d436088c084a252564b31bce6349d8c&o=" },
    { city: "Goa", via: "Delhi, Mumbai, Bangalore, Ahmedabad", img: "https://cf.bstatic.com/xdata/images/hotel/square240/521247385.jpg?k=27b17f81d9295c193029a27eab158b391d436088c084a252564b31bce6349d8c&o=" },
    { city: "Delhi", via: "Mumbai, Pune, Bangalore, Chennai", img: "https://cf.bstatic.com/xdata/images/hotel/square240/521247385.jpg?k=27b17f81d9295c193029a27eab158b391d436088c084a252564b31bce6349d8c&o=" },
    { city: "Bangalore", via: "Delhi, Pune, Mumbai, Kolkata", img: "https://cf.bstatic.com/xdata/images/hotel/square240/521247385.jpg?k=27b17f81d9295c193029a27eab158b391d436088c084a252564b31bce6349d8c&o=" },
    { city: "Mumbai", via: "Delhi, Bangalore, Chennai, Ahmedabad", img: "https://cf.bstatic.com/xdata/images/hotel/square240/521247385.jpg?k=27b17f81d9295c193029a27eab158b391d436088c084a252564b31bce6349d8c&o=" },
    { city: "Mumbai", via: "Delhi, Bangalore, Chennai, Ahmedabad", img: "https://cf.bstatic.com/xdata/images/hotel/square240/521247385.jpg?k=27b17f81d9295c193029a27eab158b391d436088c084a252564b31bce6349d8c&o=" },
  ];

const LuxuryHt = () => {
  const carouselRef = useRef(null);

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -420, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 410, behavior: "smooth" });
    }
  };

  return (
    <>

<div className="custom-cities-container">
      {cities.map((city, index) => (
        <div key={index} className="custom-city-card">
          <img src={city.image} alt={city.name} className="custom-city-image" />
          <div className="custom-city-overlay">
            <h2 className="custom-city-name">{city.name}</h2>
          </div>
        </div>
      ))}
    </div>

    <div className="deals-container">
      <h2 className="deals-heading">Deals for the weekend</h2>
      <p className="deals-subheading">Save on stays for 1 January - 30 June</p>

      <div className="carousel-wrapper">
        <button className="scroll-button left" onClick={scrollLeft}>&#10094;</button>
        
        <div className="carousel" ref={carouselRef}>
          {deals.map((deal) => (
            <div className="card" key={deal.id}>
              <img src={deal.image} alt={deal.title} />
              <div className="card-body">
                <h3 className="card-title">{deal.title}</h3>
                <p className="card-subtitle">{deal.location}</p>
                <div className="rating">
                  <span>{deal.rating}</span> <p>{deal.reviews}</p>
                </div>
                <p className="price">
                  <span className="old-price">{deal.oldPrice}</span>
                  <span className="new-price">{deal.newPrice}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        

        <button className="scroll-button right" onClick={scrollRight}>&#10095;</button>
      </div>
    </div>

    <div className="flights-containers">
      {flights.map((flight, index) => (
        <div className="flight-card" key={index}>
          <img src={flight.img} alt={flight.city} className="flight-image" />
          <div className="flight-info">
            <h3>{flight.city} Flights</h3>
            <p>Via - {flight.via}</p>
          </div>
        </div>
      ))}
    </div>

    </>
  );
};

export default LuxuryHt;
