import React,{useState} from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./Train.css";

const Train = () => {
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
      let updatedForm = {...formData,[name]: value,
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
      
            const response = await axios.post("http://localhost:3000/user/train-booking",bookingData,
              {
                headers: {
                  Authorization: `Bearer ${userDetails.token}`,
                },
              }
            );
      
            if (response.data) {
              toast.success("Your Train booking confirmed!", {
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
    <div className="train-section">
      <div className="train-image-container">
        <img src="https://img.freepik.com/free-photo/thai-retro-train-kanchanaburi-thailand_335224-778.jpg" alt="Train Travel 1" className="train-image" />
        <img src="https://img.freepik.com/free-photo/modern-high-speed-train-motion-blur_123827-23283.jpg" alt="Train Travel 2" className="train-image" />
        <img src="https://img.freepik.com/free-photo/train-running-through-green-nature_1150-11010.jpg" alt="Train Travel 3" className="train-image" />
      </div>

      <div className="train-content">
        <h2 className="section-title">Plan Your Journey with Ease</h2>
        <p className="train-description">
          Book your train tickets effortlessly with our simple and fast booking system. 
          Choose your preferred class, departure city, and enjoy a comfortable journey.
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
                <select name="busClass"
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
    </div>
  );
};

export default Train;
