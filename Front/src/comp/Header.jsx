import React, { useState } from "react";
import Holiday from "./Holiday";
import Holidays from "./Holidays";
import Train from "./Train";
import Bus from "./Bus";
import "./Header.css";
import Forex from "./Forex";
import Travel from "./Travel";
import Aero from "./Images/Aero.mp4";
import LuxuryHt from "./LuxuryHt";
import Flight from "./Flight";
import axios from "axios";
import { toast } from "react-toastify";

const Header = () => {
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    date: "",
    passengerCount: 1,
    price: 500,
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedData = { ...formData, [name]: value };

    if (name === "passengerCount") {
      const count = parseInt(value);
      updatedData.price = count * 500;
      updatedData.passengerCount = count;
    }

    setFormData(updatedData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.from || !formData.to || !formData.date) {
      toast.error("Please fill in all fields.");
      return;
    }

    const userDetails = JSON.parse(localStorage.getItem("user"));
    if (!userDetails || !userDetails.token) {
      toast.error("Please login to book.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await axios.post("http://localhost:3000/user/flight-booking",formData,
        {
          headers: {
            Authorization: `Bearer ${userDetails.token}`,
          },
        }
      );

      if (res.data) {
        toast.success("Header booking successful!");
        setFormData({
          from: "",
          to: "",
          date: "",
          passengerCount: 1,
          price: 500,
        });
      }
    } catch (err) {
      toast.error("Booking failed. Try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="flight-wrapper">
        <div className="video-bg">
          <video autoPlay loop muted playsInline>
            <source src={Aero} type="video/mp4" />
          </video>
        </div>
        <div className="video-overlay"></div>

        <div className="flight-content">
          <div className="flight-left">
            <h2 className="title">Experience the Ultimate Luxury in the Sky</h2>
            <p className="subtitle">
              Your comfort, our priority. Fly with elegance and ease.
            </p>
          </div>

          <div className="flight-right">
            <form className="flight-form-glass" onSubmit={handleSubmit}>

              <div className="input-row">
                <input type="text" name="from" placeholder="From"
                  value={formData.from}
                  onChange={handleChange}
                  required/>

                <input type="text" name="to" placeholder="To" value={formData.to}
                  onChange={handleChange}
                  required/>
              </div>

              <div className="input-row">
                <input type="date" name="date"
                  value={formData.date}
                  onChange={handleChange} required/>
                
                <input type="number" name="passengerCount"
                  placeholder="Passengers"
                  min="1" max="10"
                  value={formData.passengerCount}
                  onChange={handleChange}
                  required/>    
              </div>

              <div className="input-row">
                <input type="text" name="price"
                  value={`₹${formData.price}`}
                  readOnly/>
              </div>

              <button type="submit" disabled={isLoading}>
                {isLoading ? "Processing..." : "Book Now"}
              </button>
            </form>

            <div className="features-title">Exclusive Features</div>
            <div className="feature-bubbles">
              <span>Private Suites</span>
              <span>Onboard Chef</span>
              <span>VIP Lounge Access</span>
              <span>Spa & Wellness</span>
              <span>Spa & Wellness</span>
              <span>Spa & Wellness</span>
            </div>
          </div>
        </div>
      </div>

      <LuxuryHt />
      <Holiday />
      <Holidays />
      <Bus />
      <Train />
      <Forex />
      <Travel />
      <Flight />
    </>
  );
};

export default Header;
