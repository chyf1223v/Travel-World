import React, { useState } from "react";
import Flight from "./Flight";
import axios from "axios";
import { toast } from "react-toastify";
import "./Bus.css";

const Bus = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    departure: "",
    destination: "",
    journeyDate: "",
    busClass: "All Classes",
    passengers: 1,
    price: 500,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let updatedForm = {
      ...formData,
      [name]: value,
    };

    if (name === "busClass" || name === "passengers") {
      let basePrice = 500;

      switch (updatedForm.busClass) {
        case "Standard":
          basePrice = 500;
          break;
        case "Deluxe":
          basePrice = 800;
          break;
        case "Luxury AC":
          basePrice = 1200;
          break;
        case "Sleeper Coach":
          basePrice = 1500;
          break;
        case "Volvo":
          basePrice = 1800;
          break;
        default:
          basePrice = 500;
      }

      updatedForm.price = basePrice * updatedForm.passengers;
    }

    setFormData(updatedForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.departure || !formData.destination || !formData.journeyDate) {
      toast.error("Please fill in all required fields", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    const userDetails = JSON.parse(localStorage.getItem("user"));
    if (!userDetails || !userDetails.token) {
      toast.error("Please log in to book a trip", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    setIsLoading(true);

    try {
      const bookingData = {
        bookingType: "bus",
        source: formData.departure,
        destination: formData.destination,
        date: formData.journeyDate,
        passengers: formData.passengers,
        class: formData.busClass,
        price: formData.price,
      };

      const response = await axios.post("http://localhost:3000/user/create-booking",
        bookingData,
        {
          headers: {
            Authorization: `Bearer ${userDetails.token}`,
          },
        }
      );

      if (response.data) {
        toast.success("Bus booking confirmed!", {
          position: "top-right",
          autoClose: 3000,
        });

        setFormData({
          departure: "",
          destination: "",
          journeyDate: "",
          busClass: "All Classes",
          passengers: 1,
          price: 500,
        });
      }
    } catch (error) {
      console.error("Booking error:", error);
      toast.error(
        error.response?.data?.mssg || "Failed to create booking. Please try again.",
        {
          position: "top-right",
          autoClose: 3000,
        }
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleEnquiry = () => {
    toast.info("Your enquiry has been received. We'll contact you soon!", {
      position: "top-right",
      autoClose: 3000,
    });
  };

  return (
    <>
      <section className="bus-travel-container">
        <div className="bus-image">
          <img src="https://img.freepik.com/premium-photo/vintage-yellow-bus-parked-scenic-desert-landscape-dramatic-clouds_1153647-6913.jpg" alt="Luxury Bus"/>
         
          <div className="overlay">
            <h1>Explore the Best Bus Travel Experience</h1>
          </div>
        </div>

        <div className="bus-content">
          <p className="intro-text">
            Travel comfortably and affordably with our premium bus services.
            Enjoy spacious seating, WiFi, and air conditioning as you journey
            to your destination. Whether for business or leisure, we ensure a
            smooth and safe ride every time.
          </p>

          <form className="bus-forms" onSubmit={handleSubmit}>
            <div className="form-rows">
              <div className="form-groups">
                <label>Departure</label>
                <input type="text" name="departure" placeholder="Enter Departure City" value={formData.departure}
                  onChange={handleInputChange} required/>
              </div>

              <div className="form-groups">
                <label>Destination</label>
                <input type="text" name="destination" placeholder="Enter Destination City" value={formData.destination}
                  onChange={handleInputChange} required/>
              </div>
            </div>

            <div className="form-rows">
              <div className="form-groups">
                <label>Date of Journey</label>
                <input type="date" name="journeyDate"
                  value={formData.journeyDate}
                  onChange={handleInputChange} required/>
              </div>

              <div className="form-groups">
                <label>Class</label>
                <select
                  name="busClass"
                  value={formData.busClass}
                  onChange={handleInputChange}>

                  <option>All Classes</option>
                  <option>Standard</option>
                  <option>Deluxe</option>
                  <option>Luxury AC</option>
                  <option>Sleeper Coach</option>
                  <option>Volvo</option>
                </select>
              </div>
            </div>

            <div className="form-rows">
              <div className="form-groups">
                <label>Passengers</label>
                <input type="number" name="passengers" min="1" max="10"
                  value={formData.passengers}
                  onChange={handleInputChange}/>
              </div>

              <div className="form-groups">
                <label>Price (₹)</label>
                <input type="text" value={`₹${formData.price}`} readOnly/>
              </div>
            </div>

            <div className="bus-btns">
              <button className="book-now" type="submit" disabled={isLoading}>
                {isLoading ? "Processing..." : "Book Your Trip"}
              </button>
            
              <button
                className="book-now"
                type="button"
                onClick={handleEnquiry}
                disabled={isLoading}>
                Enquiry Now
              </button>
            </div>
          </form>
        </div>
      </section>

      <Flight />

      <div className="banner"></div>
    </>
  );
};

export default Bus;
