import React from "react";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import "./Home.css";
import Header from "./Header";
import HomeTab from "./HomeTab";

const Home = () => {
  const [activeTab, setActiveTab] = useState("all");
  const handleSearch = () => {
    console.log("Search button clicked");
  };

  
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
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "BOOK NOW",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 2,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "BOOK NOW",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 3,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "BOOK NOW",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 4,
             title: "FLAT 15% OFF*",
             description: "on International Hotels!",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "BOOK NOW",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 5,
             title: "Grab Up to ₹4000 OFF*",
             description: "on Flights, Hotels, Holiday Packages, Buses & Cabs",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "BOOK NOW",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 6,
             title: "Grab Up to ₹4000 OFF*",
             description: "on Flights, Hotels, Holiday Packages, Buses & Cabs",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "BOOK NOW",
             disclaimer: "T&C'S APPLY",
           },
         ],
         flights: [
           {
             id: 1,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 2,
             title: "Grab Up to ₹4000 OFF*",
             description: "on Flights, Hotels, Holiday Packages, Buses & Cabs",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 3,
             title: "Grab Up to ₹4000 OFF*",
             description: "on Flights, Hotels, Holiday Packages, Buses & Cabs",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
         id: 4,
             title: "Grab Up to ₹4000 OFF*",
             description: "on Flights, Hotels, Holiday Packages, Buses & Cabs",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 5,
             title: "Grab Up to ₹4000 OFF*",
             description: "on Flights, Hotels, Holiday Packages, Buses & Cabs",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 6,
             title: "Grab Up to ₹4000 OFF*",
             description: "on Flights, Hotels, Holiday Packages, Buses & Cabs",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
         ],
         hotels: [
           {
             id: 1,
             title: "Grab FLAT 17% OFF* at Oyo Hotels",
             description: "on select properties!",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "BOOK NOW",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 2,
             title: "Grab FLAT 17% OFF* at Oyo Hotels",
             description: "on select properties!",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "BOOK NOW",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 3,
             title: "Grab FLAT 17% OFF* at Oyo Hotels",
             description: "on select properties!",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "BOOK NOW",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 4,
             title: "Grab FLAT 17% OFF* at Oyo Hotels",
             description: "on select properties!",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "BOOK NOW",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 5,
             title: "Grab FLAT 17% OFF* at Oyo Hotels",
             description: "on select properties!",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "BOOK NOW",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 6,
             title: "Grab FLAT 17% OFF* at Oyo Hotels",
             description: "on select properties!",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "BOOK NOW",
             disclaimer: "T&C'S APPLY",
           },
         ],
         holidays: [
           {
             id: 1,
             title: "Say Yes to Travel",
             description: "on RuPay Cards",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 2,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 3,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 4,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 5,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 6,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
         ],
         trains: [
           {
             id: 1,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 2,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 3,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 4,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 5,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 6,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
         ],
         cabs: [
           {
             id: 1,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 2,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 3,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 4,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 5,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 6,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
         ],
         bank: [
           {
             id: 1,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 2,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 3,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 4,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 5,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
             cta: "VIEW DETAILS",
             disclaimer: "T&C'S APPLY",
           },
           {
             id: 6,
             title: "Up to 25% OFF* + Additional Savings on EMI",
             description: "for flights, hotels, holiday packages, cabs & buses.",
             image: "https://img.freepik.com/free-photo/modern-studio-apartment-design-with-bedroom-living-space_1262-12375.jpg?t=st=1742292894~exp=1742296494~hmac=fae7d0b8998c33882a86b677e0228cba55d0200b72b10c1a0b827860149eefb7&w=1480",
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
    
      <div className="home-page">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-12 text-container">
              <button className="btns">Book With Us!</button>
              <h2>
                Find Next Place
                <br/>
                To <span className="blue-text">Visit</span>
              </h2>
              <p>
                Discover amazing places at exclusive deals.
                <br />
                Eat, Shop, Visit interesting places around the world.
              </p>

              <div className="search-bar">
                <div className="search-field">
                  <label>Keywords</label>
                  <input type="text" placeholder="Type Your Keywords" />
                </div>

                <div className="search-field">
                  <label>Destination</label>
                  <select>
                    <option>Any</option>
                    <option>Europe</option>
                    <option>Asia</option>
                    <option>Americas</option>
                    <option>Africa</option>
                  </select>
                </div>

                <div className="search-field">
                  <label>Duration</label>
                  <select>
                    <option>Any</option>
                    <option>1-3 Days</option>
                    <option>3-5 Days</option>
                    <option>5-7 Days</option>
                    <option>7+ Days</option>
                  </select>
                </div>

                <button className="search-button1" onClick={()=>handleSearch()}>
                  <FaSearch />
                  <span>Search Now</span>
                </button>
              </div>

              <div className="BTNS">
                <button className="BTN" type="submit">Promotion</button>
                <button className="BTN" type="submit">Certification</button>
                <button className="BTN" type="submit">Abroad</button>
                <button className="BTN" type="submit">Course</button>
              </div>
              <div className="BTNS">
                <button className="BTN" type="submit">Skills</button>
                <button className="BTN" type="submit">Career</button>
                <button className="BTN" type="submit">Job</button>
                <button className="BTN" type="submit">Job</button>
              </div>
              <div className="community">
                <p>
                  Join the community of
                  <span className="highlight"> 10,948,613 </span>
                  learners.
                </p>
              </div>
            </div>
            <div className="col-lg-6 col-md-12 video-container">
              <div className="image-wrapper">
                <img
                  src="https://img.freepik.com/free-photo/vertical-shot-river-surrounded-by-mountains-meadows-scotland_181624-27881.jpg?t=st=1741695754~exp=1741699354~hmac=000a32efeaf66039c50dc24e27763708ebeaf5590f8f6da19122fd3aebe4d460&w=740"
                  alt="Mountain lake with beautiful landscape" className="main-image"/>
              </div>
            </div>
          </div>
        </div>
      </div>

      <HomeTab/>


      {/* new section */}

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
                 onClick={() => setActiveTab(tab.id)}>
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
                   <img src={offer.image} alt={offer.title} />
                 </div>
                 <div className="offer-details">
                   <h3 className="offer-title">{offer.title}</h3>
                   <hr className="hrtag"/>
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
       </div>

       <Header/>
   </>
  )
};

export default Home;
