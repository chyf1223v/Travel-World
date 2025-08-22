import React, { useState } from "react";
import { FaPlane, FaHotel, FaHome, FaUmbrella, FaTrain, FaBus, FaTaxi, FaCreditCard, FaShieldAlt, FaMapMarkerAlt, FaCalendarAlt, FaUsers ,FaGlobeAmericas } from "react-icons/fa";
import { IoSwapHorizontal } from "react-icons/io5";
import "./HomeTab.css";

const HOTEL_CATEGORIES = [
  {
    name: 'Budget Hotels',
    description: 'Affordable stays for budget-conscious travelers',
    image: 'https://img.freepik.com/free-photo/colonial-style-house-night-scene_1150-17925.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid'
  },
  {
    name: 'Luxury Resorts',
    description: 'Premium accommodations with top-notch amenities',
    image: 'https://img.freepik.com/free-photo/umbrella-chair_74190-3726.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid'
  },
  {
    name: 'Boutique Hotels',
    description: 'Unique and stylish accommodations',
    image:'https://img.freepik.com/free-photo/tropical-hotel-holiday-background-resort_1203-4943.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid'
  },
  {
    name: 'Homestays',
    description: 'Experience local living and culture',
    image: 'https://img.freepik.com/free-photo/hammocks-umbrellas-placed-row_1203-185.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid'
  }
];

const HOMESTAY_CATEGORIES = [
  {
    name: 'Farm Stays',
    description: 'Experience rural life and agricultural traditions',
    image: 'https://img.freepik.com/free-photo/thatch-roof-house_1308-41408.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid'
  },
  {
    name: 'Eco Retreats',
    description: 'Sustainable and environmentally friendly accommodations',
    image: 'https://img.freepik.com/free-photo/luxury-water-swimming-resort-hotel_1203-4648.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid'
  },
  {
    name: 'Heritage Homes',
    description: 'Stay in traditional homes with rich cultural history',
    image: 'https://img.freepik.com/free-photo/photorealistic-wooden-house-with-timber-structure_23-2151302632.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid'
  },
  {
    name: 'Heritage Homes',
    description: 'Stay in traditional homes with rich cultural history',
    image: 'https://img.freepik.com/free-photo/light-garden-luxury-pool-nature_1203-4908.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid'
  },
 
];

const HOLIDAY_PACKAGES = [
  {
    name: 'Beach Paradise',
    description: 'Tropical getaway with sun, sand, and relaxation',
    image: 'https://img.freepik.com/free-photo/beautiful-tropical-beach-sea-ocean-with-palm-tree_74190-6720.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid',
    duration: '5 Nights 6 Days',
    price: '₹ 29,999'
  },
  {
    name: 'Mountain Escape',
    description: 'Scenic mountain adventure with breathtaking views',
    image: 'https://img.freepik.com/free-photo/beautiful-landscape-mountain-pine-forest-with-snowy-peak_181624-16168.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid',
    duration: '4 Nights 5 Days',
    price: '₹ 34,999'
  },
  {
    name: 'Cultural Heritage Tour',
    description: 'Explore rich historical sites and cultural landmarks',
    image: 'https://img.freepik.com/free-photo/beautiful-architecture-red-fort-delhi-india_181624-12632.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid',
    duration: '6 Nights 7 Days',
    price: '₹ 39,999'
  },
];

const TRAIN_STATIONS = [
  { 
    city: "Delhi", 
    code: "DLI", 
    fullName: "Delhi Junction Railway Station" 
  },
  { 
    city: "Mumbai", 
    code: "CSTM", 
    fullName: "Chhatrapati Shivaji Maharaj Terminus" 
  },
  { 
    city: "Bangalore", 
    code: "SBC", 
    fullName: "Bangalore City Junction" 
  },
  { 
    city: "Chennai", 
    code: "MAS", 
    fullName: "Chennai Central Railway Station" 
  },
  { 
    city: "Kolkata", 
    code: "KOAA", 
    fullName: "Kolkata Railway Station" 
  },
  { 
    city: "Hyderabad", 
    code: "HYB", 
    fullName: "Hyderabad Deccan Railway Station" 
  }
];

const DESTINATIONS = [
  { 
    city: "Delhi", 
    code: "DEL", 
    airport: "Indira Gandhi International Airport" 
  },
  { 
    city: "Mumbai", 
    code: "BOM", 
    airport: "Chhatrapati Shivaji International Airport" 
  },
  { 
    city: "Bangalore", 
    code: "BLR", 
    airport: "Kempegowda International Airport" 
  },
  { 
    city: "Chennai", 
    code: "MAA", 
    airport: "Chennai International Airport" 
  },
  { 
    city: "Kolkata", 
    code: "CCU", 
    airport: "Netaji Subhas Chandra Bose International Airport" 
  },
  { 
    city: "Hyderabad", 
    code: "HYD", 
    airport: "Rajiv Gandhi International Airport" 
  }
];
 // Bus
  const BUS_STATIONS = [
    { 
      city: "Delhi", 
      state: "National Capital Territory",
      fullName: "Delhi Inter-State Bus Terminal" 
    },
    { 
      city: "Mumbai", 
      state: "Maharashtra",
      fullName: "Mumbai Central Bus Station" 
    },
    { 
      city: "Bangalore", 
      state: "Karnataka",
      fullName: "Bangalore Metropolitan Transport Corporation" 
    },
    { 
      city: "Chennai", 
      state: "Tamil Nadu",
      fullName: "Chennai Mofussil Bus Terminus" 
    },
    { 
      city: "Kolkata", 
      state: "West Bengal",
      fullName: "Kolkata State Transport Corporation" 
    },
    { 
      city: "Hyderabad", 
      state: "Telangana",
      fullName: "TSRTC Central Bus Station" 
    }
  ];
  
  const BUS_OPERATORS = [
    {
      name: "Volvo AC Buses",
      description: "Comfortable AC buses with premium amenities",
      image: "https://img.freepik.com/free-photo/modern-interior-new-car_1232-1708.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid"
    },
    {
      name: "Sleeper Buses",
      description: "Overnight journey with comfortable sleeping arrangements",
      image: "https://img.freepik.com/premium-photo/exhausted-travelers-feet-hotel-room-with-leather-sneakers-suitcase_641503-150445.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid"
    },
    {
      name: "Non-AC Regular Buses",
      description: "Budget-friendly travel options",
      image: "https://img.freepik.com/premium-photo/wanderlust-adventure-concept-background-what-take-trip-camera-jar-with-money-shoes_522472-3498.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid"
    },
    {
      name: "Government Buses",
      description: "State-run buses with extensive route networks",
      image: "https://img.freepik.com/free-photo/large-buildings-with-dome-lights_1127-2223.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid"
    }
  ];
  
  const BUS_ROUTES = [
    {
      from: "Delhi",
      to: "Jaipur",
      duration: "5h 30m",
      price: "₹ 499",
      operators: ["Volvo", "State Transport"]
    },
    {
      from: "Mumbai",
      to: "Pune",
      duration: "3h 45m",
      price: "₹ 299",
      operators: ["Neeta Tours", "MSRTC"]
    },
    {
      from: "Bangalore",
      to: "Mysore",
      duration: "2h 15m",
      price: "₹ 249",
      operators: ["KSRTC", "Private Operators"]
    }
  ];


  // cab
  const CAB_TYPES = [
    {
      name: "SUV",
      description: "Spacious 6-seater for group travel",
      image: "https://img.freepik.com/premium-photo/vintage-car-parking-lot_1048944-7751523.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid"
    },
    {
      name: "Luxury",
      description: "Premium cars for a comfortable journey",
      image: "https://img.freepik.com/premium-photo/vintage-car-parking-lot_1048944-7751523.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid"
    },
    {
      name: "Mini",
      description: "Compact and economical city rides",
      image: "https://img.freepik.com/premium-photo/female-chauffeur-waits-business-people-near-minivan-taxi_506452-23604.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid"
    }
  ];
  
  const CAB_ROUTES = [
    {
      from: "Airport",
      to: "City Center",
      duration: "45 mins",
      price: "₹ 799",
      type: "Sedan"
    },
    {
      from: "Railway Station",
      to: "Hotel",
      duration: "30 mins",
      price: "₹ 599",
      type: "Mini"
    },
    {
      from: "Business District",
      to: "Residential Area",
      duration: "40 mins",
      price: "₹ 699",
      type: "SUV"
    }
  ];

  // credit card
  const CREDIT_CARD_TYPES = [
    {
      name: 'Travel Rewards Card',
      image: 'https://img.freepik.com/premium-psd/hand-with-floating-business-card_23-2150337244.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid',
      description: 'Earn miles and travel benefits',
      annualFee: '$99',
      benefits: ['Free airport lounge access', 'Travel insurance', 'Miles accumulation']
    },
    {
      name: 'Cashback Card',
      image: 'https://img.freepik.com/free-vector/cashback-banner-template_23-2148779192.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid',
      description: 'Earn cashback on everyday spending',
      annualFee: '$0',
      benefits: ['Up to 2% cashback', 'No annual fee', 'Instant rewards']
    },
    {
      name: 'Premium Credit Card',
      image: 'https://img.freepik.com/free-photo/credit-cards-that-are-stacked-neatly-together_1150-16361.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid',
      description: 'Exclusive benefits for high spenders',
      annualFee: '$499',
      benefits: ['Concierge service', 'Airport transfers', 'High credit limit']
    }
  ];

  const CARD_PURPOSES = [
    'Travel', 
    'Shopping', 
    'Business', 
    'Student', 
    'Dining & Entertainment'
  ];

  // travel
  const TRAVEL_INSURANCE_PLANS = [
    {
      name: 'Basic Traveler',
      image: 'https://img.freepik.com/free-photo/smartphone-money-near-tourist-stuff_23-2147746338.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid',
      description: 'Essential coverage for budget travelers',
      price: '$20-$40',
      coverage: [
        'Medical expenses up to $50,000',
        'Trip cancellation',
        'Lost baggage protection',
        'Emergency medical evacuation'
      ],
      bestFor: 'Solo travelers, short trips'
    },
    {
      name: 'Comprehensive Protect',
      image: 'https://img.freepik.com/premium-photo/travel-industry-insurance-solutions-airlines_1322553-23327.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid',
      description: 'Comprehensive protection for all travelers',
      price: '$50-$80',
      coverage: [
        'Medical expenses up to $100,000',
        'Trip cancellation and interruption',
        'Comprehensive baggage protection',
        'Emergency medical evacuation',
        'Adventure sports coverage',
        '24/7 global assistance'
      ],
      bestFor: 'Families, adventure travelers'
    },
    {
      name: 'Premium Global',
      image: 'https://img.freepik.com/premium-photo/statue-liberty-buildings-glass-ball_250014-129.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid',
      description: 'Ultimate protection for international travelers',
      price: '$100-$150',
      coverage: [
        'Unlimited medical expenses',
        'Full trip cancellation',
        'High-value baggage protection',
        'Emergency medical evacuation',
        'Adventure and extreme sports coverage',
        'Rental car protection',
        'Missed connection coverage'
      ],
      bestFor: 'Frequent international travelers'
    }
  ];

  const DESTINATIONSS = [
    'Domestic', 
    'Europe', 
    'Asia', 
    'North America', 
    'South America', 
    'Australia', 
    'Africa'
  ];

  const TRAVEL_DURATIONS = [
    '1-7 days',
    '8-15 days',
    '16-30 days',
    '31-60 days',
    '61-90 days'
  ];
 

const HomeTab = () => {
  const [activeTab, setActiveTab] = useState("Flights");
  const [tripType, setTripType] = useState("One Way");
  const [formData, setFormData] = useState({
    toDestination: "Mumbai",
    fromDestination: "Delhi",
  });

  const [specialFare, setSpecialFare] = useState("Regular");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDestinationDialogOpen, setIsDestinationDialogOpen] = useState(false);
  const [currentDestinationField, setCurrentDestinationField] = useState(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [travelClass, setTravelClass] = useState('Economy/Premium Economy');

  // Hotels Tab State/
  const [hotelDestination, setHotelDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [hotelGuests, setHotelGuests] = useState(1);

  // Homestays Tab State/
  const [homestayDestination, setHomestayDestination] = useState(''); 
  const [homestayCheckIn, setHomestayCheckIn] = useState('');
  const [homestayCheckOut, setHomestayCheckOut] = useState('');
  const [homestayGuests, setHomestayGuests] = useState(1);

  // Holiday Packages State/
  const [holidayDestination, setHolidayDestination] = useState('');
  const [holidayCheckIn, setHolidayCheckIn] = useState('');
  const [holidayTravelers, setHolidayTravelers] = useState(1);

  const totalTravelers = adults + children + infants;

  // Airport details city/
  const getAirportDetails = (city) => {
    const destination = DESTINATIONS.find(dest => dest.city === city);
    return destination || { code: "---", airport: "Select Airport" };
  };

  //Train
  const getTrainStationDetails = (city) => {
    const station = TRAIN_STATIONS.find(st => st.city === city);
    return station || { code: "---", fullName: "Select Station" };
  };

  // train
  const [trainTripType, setTrainTripType] = useState("One Way");
  const [trainFormData, setTrainFormData] = useState({
    toDestination: "Mumbai",
    fromDestination: "Delhi",
  });
  
  const [trainDate, setTrainDate] = useState('');
  const [trainTotalPassengers, setTrainTotalPassengers] = useState(1);
  const [trainClass, setTrainClass] = useState('Second Sleeper');
  const [isTrainDestinationDialogOpen, setIsTrainDestinationDialogOpen] = useState(false);
  const [currentTrainDestinationField, setCurrentTrainDestinationField] = useState(null);

  // bus
  const [busFormData, setBusFormData] = useState({
    fromDestination: "Delhi",
    toDestination: "Mumbai",
  });
  const [busDate, setBusDate] = useState('');
  const [busPassengers, setBusPassengers] = useState(1);
  const [isDestinationDialogOpens, setIsDestinationDialogOpens] = useState(false);
  const [currentDestinationFields, setCurrentDestinationFields] = useState(null);

// cab
const [cabFormData, setCabFormData] = useState({
  fromDestination: "Airport",
  toDestination: "City Center",
});
const [cabDate, setCabDate] = useState('');
const [cabTime, setCabTime] = useState('');
const [cabPassengers, setCabPassengers] = useState(1);
const [selectedCabType, setSelectedCabType] = useState("Sedan");
 
// credit card
const [creditCardFormData, setCreditCardFormData] = useState({
  cardType: '',
  purpose: '',
});

// travel ins.
const [insuranceFormData, setInsuranceFormData] = useState({
  destination: '',
  travelDuration: '',
  travelers: 1,
  coverageType: ''
});




  const renderCounterRow = (label, value, onIncrease, onDecrease, maxValue = 9, minValue = 0) => (
    <div className="counter-row">
      <span className="counter-label">{label}</span>
      <div className="counter-controls">
        <button className="counter-btn" 
          onClick={onDecrease} 
          disabled={value <= minValue}>-
        </button>
        <span className="counter-value">{value}</span>
        <button 
          className="counter-btn" 
          onClick={onIncrease} 
          disabled={value >= maxValue}> +
        </button>
      </div>
    </div>
  ); 

  const renderTripTypeContent = () => {
    if (tripType === "One Way") {
      return (
        <div className="trip-content one-way">
          <div className="date-field">
            <label>Departure <input type="date"/></label>
          </div>
          <div className="return-field date-field">
            <label>Return <input type="date"/></label>
          </div>
        </div>
      );
    } else {
      return (
        <div className="trip-content round-trip">
          <div className="date-field">
            <label>Departure <input type="date"/></label>
          </div>
          <div className="return-field date-field">
            <label>Return <input type="date"/></label>
          </div>
        </div>
      );
    }
  };


  //  dialog box /
  const renderDestinationDialog = () => (
    <div className="destination-dialog">
      <div className="dialog-content">
        <div className="dialog-header">
          <h3>Select {currentDestinationField === 'from' ? 'Origin' : 'Destination'}</h3>
          <button 
            className="close-btn" 
            onClick={() => setIsDestinationDialogOpen(false)}>✕
          </button>
        </div>
        
        <div className="destination-list">
          {DESTINATIONS.filter(dest => 
            currentDestinationField === 'from' 
              ? dest.city !== formData.toDestination 
              : dest.city !== formData.fromDestination
          ).map((dest) => (
            <div 
              key={dest.city} 
              className="destination-item"
              onClick={() => {
                setFormData(prev => ({
                  ...prev,
                  [currentDestinationField === 'from' ? 'fromDestination' : 'toDestination']: dest.city
                }));
                setIsDestinationDialogOpen(false);
              }}>
              <div className="destination-city">{dest.city}</div>
              <div className="destination-airport">{dest.airport}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderFlightsTab = () => (
    <>
      <div className="booking-header">
        <div className="trip-types">
          {['One Way','Round Trip'].map((type) => (
            <label key={type} className="trip-type-label">
              <input type="radio" name="tripType" 
                checked={tripType === type} 
                onChange={() => setTripType(type)}/>
              <span>{type}</span>
            </label>
          ))}
        </div>
        <div className="book-international">Book International and Domestic Flights</div>
      </div>

      <div className="search-fields">
        <div className="location-fields">
          <div 
            className="from-field"
            onClick={() => {
              setCurrentDestinationField('from');
              setIsDestinationDialogOpen(true);
            }}>
            <label>From</label>
            <div className="city-display">
              <h2>{formData?.fromDestination}</h2>
              <div className="airport-info">
                {getAirportDetails(formData?.fromDestination).code}, 
                {getAirportDetails(formData?.fromDestination).airport}
              </div>
            </div>
          </div>

          <div className="swap-icon">
            <IoSwapHorizontal 
              onClick={() => setFormData((prev) => ({ 
                fromDestination: prev?.toDestination, 
                toDestination: prev?.fromDestination 
              }))}/>
          </div>

          <div 
            className="to-field"
            onClick={() => {
              setCurrentDestinationField('to');
              setIsDestinationDialogOpen(true);
            }}>
            <label>To</label>
            <div className="city-display">
              <h2>{formData?.toDestination}</h2>
              <div className="airport-info">
                {getAirportDetails(formData?.toDestination).code}, 
                {getAirportDetails(formData?.toDestination).airport}
              </div>
            </div>
          </div>
        </div>

        {renderTripTypeContent()}

        <div className="traveler-container">
          <div 
            className="traveler-field"
            onClick={() => setIsDialogOpen(true)}>
            <label className="traveler-label">
              Travellers & Class 
              <span className="dropdown-icon">▼</span>
            </label>
            <div className="traveler-display">
              <h2>{totalTravelers} <span>Traveller{totalTravelers !== 1 ? 's' : ''}</span></h2>
              <div className="class-info">{travelClass}</div>
            </div>
          </div>

          {isDialogOpen && (
            <div className="traveler-dialog">
              <div className="dialog-content">
                <div className="dialog-header">
                  <h3>Travellers & Class</h3>
                  <button 
                    className="close-btn" 
                    onClick={() => setIsDialogOpen(false)}>
                    ✕
                  </button>
                </div>
                
                <div className="dialog-body">
                  {renderCounterRow(
                    'Adults (12y +)', 
                    adults, 
                    () => setAdults(Math.min(adults + 1, 9)), 
                    () => setAdults(Math.max(adults - 1, 1)),
                    9,1)}
                  
                  {renderCounterRow(
                    'Children (2-12y)', 
                    children, 
                    () => setChildren(Math.min(children + 1, 6)), 
                    () => setChildren(Math.max(children - 1, 0)),
                    6)}
                  
                  {renderCounterRow(
                    'Infants (below 2y)', 
                    infants, 
                    () => setInfants(Math.min(infants + 1, 6)), 
                    () => setInfants(Math.max(infants - 1, 0)),
                    6)}

                  <div className="travel-class-section">
                    <p>Travel Class</p>
                    <div className="travel-class-options">
                      {['Economy/Premium Economy', 'Premium Economy', 'Business', 'First Class'].map((cls) => (
                        <button
                          key={cls}
                          className={`class-btn ${travelClass === cls ? 'selected' : ''}`}
                          onClick={() => setTravelClass(cls)}>
                          {cls}
                        </button>))}
                    </div>
                  </div>

                  <button 
                    className="apply-btn"
                    onClick={() => setIsDialogOpen(false)}>
                    Apply
                  </button>
                </div>
              </div>
            </div>)}
        </div>
      </div>

      <div className="fare-selection">
        <div className="fare-header">
          <span>Select a special fare</span>
          <span className="extra-savings">EXTRA SAVINGS</span>
        </div>
        <div className="fare-options">
          {['Regular', 'Student', 'Senior Citizen', 'Armed Forces', 'Doctor and Nurses'].map((fare) => (
            <label key={fare} className="fare-option">
              <input type="radio" name="fare" checked={specialFare === fare} onChange={() => setSpecialFare(fare)}/>
              <div className="fare-details">
                <div className="fare-name">{fare}</div>
                <div className="fare-info">Up to ₹ 600 off</div>
              </div>
            </label>))}
        </div>
      </div>
 
      {isDestinationDialogOpen && renderDestinationDialog()}
    </>
  );

  const renderHotelsTab = () => (
    <div className="hotels-container">
      <div className="hotels-search-section">
        <div className="hotels-search-fields">
          <div className="hotel-input-field">
            <FaMapMarkerAlt className="input-icon" />
            <input 
              type="text" 
              placeholder="Enter destination" 
              value={hotelDestination}
              onChange={(e) => setHotelDestination(e.target.value)}/>
          </div>
          <div className="hotel-input-field">
            <FaCalendarAlt className="input-icon"/>
            <input 
              type="date" 
              placeholder="Check-in" 
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}/>
          </div>
          <div className="hotel-input-field">
            <FaCalendarAlt className="input-icon"/>
            <input 
              type="date" 
              placeholder="Check-out" 
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}/>
          </div>
          <div className="hotel-input-field">
            <FaUsers className="input-icon"/>
            <input 
              type="number" 
              placeholder="Guests" 
              value={hotelGuests}
              onChange={(e) => setHotelGuests(parseInt(e.target.value) || 1)}
              min="1"/>
          </div>
          <button className="search-hotels-btn">Search Hotels</button>
        </div>
      </div>

      <div className="hotel-categories">
        <h2>Explore Hotel Categories</h2>
        <div className="categories-grid">
          {HOTEL_CATEGORIES.map((category, index) => (
            <div key={index} className="category-card">
              <img 
                src={category.image} 
                alt={category.name} 
                className="category-image"/>
              <div className="category-overlay">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <button className="explore-btn">Explore</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hotel-deals-section">
        <h2>Special Deals & Offers</h2>
        <div className="deals-grid">
          <div className="deal-card">
            <img 
              src="https://img.freepik.com/free-photo/swimming-pool-beach-luxury-hotel-type-entertainment-complex-amara-dolce-vita-luxury-hotel-resort-tekirova-kemer-turkey_146671-18726.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid" 
              alt="Summer Deals" 
              className="deal-image"/>
            <div className="deal-overlay">
              <h3>Summer Vacation Specials</h3>
              <p>Upto 50% off on selected destinations</p>
              <button className="book-now-btn">Book Now</button>
            </div>
          </div>
          <div className="deal-card">
            <img 
              src="https://img.freepik.com/free-photo/outdoor-swimming-pool-hotel-resort-summer-vacation_74190-3887.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid" 
              alt="Weekend Deals" 
              className="deal-image"/>
            <div className="deal-overlay">
              <h3>Weekend Getaways</h3>
              <p>Flat 30% off on short stays</p>
              <button className="book-now-btn">Book Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderHomestaysTab = () => (
    <div className="hotels-container">
    <div className="hotels-search-section">
      <div className="hotels-search-fields">
        <div className="hotel-input-field">
          <FaMapMarkerAlt className="input-icon" />
          <input 
            type="text" 
            placeholder="Enter destination" 
            value={hotelDestination}
            onChange={(e) => setHotelDestination(e.target.value)}/>
        </div>
        <div className="hotel-input-field">
          <FaCalendarAlt className="input-icon" />
          <input 
            type="date" 
            placeholder="Check-in" 
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}/>
        </div>
        <div className="hotel-input-field">
          <FaCalendarAlt className="input-icon"/>
          <input 
            type="date" 
            placeholder="Check-out" 
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}/>
        </div>
        <div className="hotel-input-field">
          <FaUsers className="input-icon"/>
          <input 
            type="number" 
            placeholder="Guests" 
            value={hotelGuests}
            onChange={(e) => setHotelGuests(parseInt(e.target.value) || 1)}
            min="1"/>
        </div>
        <button className="search-hotels-btn">Search Hotels</button>
      </div>
    </div>

    <div className="hotel-categories">
      <h2>Explore Homestays Categories</h2>
      <div className="categories-grid">
        {HOMESTAY_CATEGORIES.map((category, index) => (
          <div key={index} className="category-card">
            <img 
              src={category.image} 
              alt={category.name} 
              className="category-image"/>
            <div className="category-overlay">
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <button className="explore-btn">Explore</button>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="hotel-deals-section">
      <h2>Special Deals & Offers</h2>
      <div className="deals-grid">
        <div className="deal-card">
          <img 
            src="https://img.freepik.com/free-photo/swimming-pool-beach-luxury-hotel-type-entertainment-complex-amara-dolce-vita-luxury-hotel-resort-tekirova-kemer-turkey_146671-18726.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid" 
            alt="Summer Deals" 
            className="deal-image"/>
          <div className="deal-overlay">
            <h3>Summer Vacation Specials</h3>
            <p>Upto 50% off on selected destinations</p>
            <button className="book-now-btn">Book Now</button>
          </div>
        </div>
        <div className="deal-card">
          <img 
            src="https://img.freepik.com/free-photo/outdoor-swimming-pool-hotel-resort-summer-vacation_74190-3887.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid" 
            alt="Weekend Deals" 
            className="deal-image"/>
          <div className="deal-overlay">
            <h3>Weekend Getaways</h3>
            <p>Flat 30% off on short stays</p>
            <button className="book-now-btn">Book Now</button>
          </div>
        </div>
      </div>
    </div>
  </div>

  );

  // Holiday/
  const renderHolidayPackagesTab = () => (
    <div className="holiday-packages-container">
      <div className="holiday-packages-search-section">
        <div className="holiday-packages-search-fields">
          <div className="holiday-input-field">
            <FaMapMarkerAlt className="input-icon" />
            <input 
              type="text" 
              placeholder="Enter destination" 
              value={holidayDestination}
              onChange={(e) => setHolidayDestination(e.target.value)}/>
          </div>
          <div className="holiday-input-field">
            <FaCalendarAlt className="input-icon"/>
            <input 
              type="date" 
              placeholder="Check-in" 
              value={holidayCheckIn}
              onChange={(e) => setHolidayCheckIn(e.target.value)}/>
          </div>
          <div className="holiday-input-field">
            <FaUsers className="input-icon"/>
            <input 
              type="number" 
              placeholder="Travelers" 
              value={holidayTravelers}
              onChange={(e) => setHolidayTravelers(parseInt(e.target.value) || 1)}
              min="1"/>
          </div>
          <button className="search-holiday-packages-btn">Search Packages</button>
        </div>
      </div>

      <div className="holiday-packages-section">
        <h2>Popular Holiday Packages</h2>
        <div className="packages-grid">
          {HOLIDAY_PACKAGES.map((pkg, index) => (
            <div key={index} className="package-card">
              <img 
                src={pkg.image} 
                alt={pkg.name} 
                className="package-image"/>
              <div className="package-overlay">
                <h3>{pkg.name}</h3>
                <p>{pkg.description}</p>
                <div className="package-details">
                  <span className="package-duration">{pkg.duration}</span>
                  <span className="package-price">{pkg.price}</span>
                </div>
                <button className="explore-pkg-btn">Explore Package</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="holiday-deals-section">
        <h2>Special Holiday Deals</h2>
        <div className="deals-grid">
          <div className="deal-card">
            <img 
              src="https://img.freepik.com/free-photo/beautiful-landscape-mountain-pine-forest-with-snowy-peak_181624-16168.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid" 
              alt="Winter Packages" 
              className="deal-image"/>
            <div className="deal-overlay">
              <h3>Winter Special Packages</h3>
              <p>Upto 45% off on selected destinations</p>
              <button className="book-now-btn">Book Now</button>
            </div>
          </div>
          <div className="deal-card">
            <img 
              src="https://img.freepik.com/free-photo/beautiful-architecture-red-fort-delhi-india_181624-12632.jpg?uid=R188274421&ga=GA1.1.1705641940.1739949594&semt=ais_hybrid" 
              alt="Cultural Tours" 
              className="deal-image"/>
            <div className="deal-overlay">
              <h3>Cultural Heritage Tours</h3>
              <p>Flat 40% off on group bookings</p>
              <button className="book-now-btn">Book Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  //train 
const renderTrainDestinationDialog = () => (
  <div className="destination-dialog">
    <div className="dialog-content">
      <div className="dialog-header">
        <h3>Select {currentTrainDestinationField === 'from' ? 'Origin' : 'Destination'}</h3>
        <button 
          className="close-btn" 
          onClick={() => setIsTrainDestinationDialogOpen(false)}>✕
        </button>
      </div>
      
      <div className="destination-list">
        {TRAIN_STATIONS.filter(st => 
          currentTrainDestinationField === 'from' 
            ? st.city !== trainFormData.toDestination 
            : st.city !== trainFormData.fromDestination
        ).map((st) => (
          <div 
            key={st.city} 
            className="destination-item"
            onClick={() => {
              setTrainFormData(prev => ({
                ...prev,
                [currentTrainDestinationField === 'from' ? 'fromDestination' : 'toDestination']: st.city
              }));
              setIsTrainDestinationDialogOpen(false);
            }}>
            <div className="destination-city">{st.city}</div>
            <div className="destination-airport">{st.fullName}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const renderTrainsTab = () => (
  <div className="train-main-container">
  <div className="trains-container">
    <div className="bookings-headers">
      <div className="trip-types">
        {[].map((type) => (
          <label key={type} className="trip-type-label">
            <input type="radio" name="trainTripType" 
              checked={trainTripType === type} 
              onChange={() => setTrainTripType(type)}/>
            <span>{type}</span>
          </label>
        ))}
      </div>
    </div>

    <div className="train-content">
    <div className="train-search-fields">
      <div className="location-fields">
        <div 
          className="from-field"
          onClick={() => {
            setCurrentTrainDestinationField('from');
            setIsTrainDestinationDialogOpen(true);
          }}>
          <label>From</label>
          <div className="city-display">
            <h2>{trainFormData?.fromDestination}</h2>
            <div className="station-info">
              {getTrainStationDetails(trainFormData?.fromDestination).code}, 
              {getTrainStationDetails(trainFormData?.fromDestination).fullName}
            </div>
          </div>
        </div>

        <div className="swap-icon">
          <IoSwapHorizontal 
            onClick={() => setTrainFormData((prev) => ({ 
              fromDestination: prev?.toDestination, 
              toDestination: prev?.fromDestination 
            }))}/>
        </div>

        <div 
          className="to-field"
          onClick={() => {
            setCurrentTrainDestinationField('to');
            setIsTrainDestinationDialogOpen(true);
          }}>
          <label>To</label>
          <div className="city-display">
            <h2>{trainFormData?.toDestination}</h2>
            <div className="station-info">
              {getTrainStationDetails(trainFormData?.toDestination).code}, 
              {getTrainStationDetails(trainFormData?.toDestination).fullName}
            </div>
          </div>
        </div>
      </div>

      <div className="train-date-field">
        <label>Date of Journey</label>
        <input type="date" value={trainDate} onChange={(e) => setTrainDate(e.target.value)}/>
      </div>

      <div className="train-passenger-field">
        <label>Passengers</label>
        <div 
          className="passengers-display"
          onClick={() => setIsDialogOpen(true)}>
          <span>{trainTotalPassengers} Passenger{trainTotalPassengers !== 1 ? 's' : ''}</span>
          <span className="dropdown-icon">▼</span>
        </div>
      </div>

      <div className="train-class-field">
        <label>Class</label>
        <div className="train-class-dropdown">
          <select 
            value={trainClass} 
            onChange={(e) => setTrainClass(e.target.value)}>
            {['Second Sleeper', 'Third AC', 'Second AC', 'First AC', 'Chair Car'].map(cls => (
              <option key={cls} value={cls}>{cls}</option>
            ))}
          </select>
        </div>
      </div>

      <button className="search-trains-btn">Search Trains</button>
    </div>
    </div>
    </div>
    <div className="train-images">
      <img src="https://img.freepik.com/free-photo/brown-wooden-house-near-trees-hill_395237-236.jpg?t=st=1742531647~exp=1742535247~hmac=cef4d67688a3571af44e1c76869ad03d9bf1a88028924db10e4ed77a0b1de218&w=1800"/>
      <img src="https://img.freepik.com/free-photo/brown-wooden-house-near-trees-hill_395237-236.jpg?t=st=1742531647~exp=1742535247~hmac=cef4d67688a3571af44e1c76869ad03d9bf1a88028924db10e4ed77a0b1de218&w=1800"/>
    </div>


    {isTrainDestinationDialogOpen && renderTrainDestinationDialog()}
  </div>
);  


// bus
const renderBusesTab = () => {
return(
    <div className="buses-container">
      <div className="bus-search-section">
        <div className="bus-search-fields">
          <div className="location-fields">
            <div 
              className="from-field"
              onClick={() => {
                setCurrentDestinationFields('from');
                setIsDestinationDialogOpens(true);
              }}>
              <label>From</label>
              <div className="city-display">
                <h2>{busFormData?.fromDestination}</h2>
              </div>
            </div>

            <div className="swap-icon">
              <IoSwapHorizontal 
                onClick={() => setBusFormData((prev) => ({ 
                  fromDestination: prev?.toDestination, 
                  toDestination: prev?.fromDestination 
                }))}/>
            </div>

            <div  className="to-field"
              onClick={() => {
                setCurrentDestinationFields('to');
                setIsDestinationDialogOpens(true);
              }}>
              <label>To</label>
              <div className="city-display">
                <h2>{busFormData?.toDestination}</h2>
              </div>
            </div>
          </div>

          <div className="bus-date-field">
            <FaCalendarAlt className="input-icon"/>
            <input type="date" placeholder="Journey Date" 
              value={busDate}
              onChange={(e) => setBusDate(e.target.value)}/>
          </div>

          <div className="bus-passengers-field">
            <FaUsers className="input-icon"/>
            <input type="number" placeholder="Passengers" value={busPassengers}
              onChange={(e) => setBusPassengers(parseInt(e.target.value) || 1)} min="1"/>
          </div>

          <button className="search-buses-btn">Search Buses</button>
        </div>
      </div>

      <div className="bus-operators-section">
        <h2>Bus Types & Operators</h2>
        <div className="operators-grid">
          {BUS_OPERATORS.map((operator, index) => (
            <div key={index} className="operator-card">
              <img 
                src={operator.image} 
                alt={operator.name} 
                className="operator-image"/>
              <div className="operator-overlay">
                <h3>{operator.name}</h3>
                <p>{operator.description}</p>
                <button className="explore-btn">More Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="popular-routes-section">
        <h2>Popular Bus Routes</h2>
        <div className="routes-grid">
          {BUS_ROUTES.map((route, index) => (
            <div key={index} className="route-card">
              <div className="route-header">
                <div className="route-from">{route.from}</div>
                <span className="route-separator">→</span>
                <div className="route-to">{route.to}</div>
              </div>
              <div className="route-details">
                <div className="route-duration">Duration: {route.duration}</div>
                <div className="route-price">Price: {route.price}</div>
                <div className="route-operators">
                  Operators: {route.operators.join(', ')}
                </div>
              </div>
              <button className="book-route-btn">Book Now</button>
            </div>
          ))}
        </div>
      </div>

      {isDestinationDialogOpens && renderDestinationDialog(
        isDestinationDialogOpens, setIsDestinationDialogOpens, currentDestinationFields, busFormData, setBusFormData
      )}
    </div>
)};

// cab
const renderCabsTab = () => {
  const renderCabDestinationDialog = () => (
    <div className="destination-dialog">
      <div className="dialog-content">
        <div className="dialog-header">
          <h3>Select {currentDestinationField === 'from' ? 'Pickup' : 'Drop'} Location</h3>
          <button 
            className="close-btn" 
            onClick={() => setIsDestinationDialogOpen(false)}>✕
          </button>
        </div>
        
        <div className="destination-list">
          {[
            "Airport", 
            "Railway Station", 
            "Hotel", 
            "City Center", 
            "Business District", 
            "Residential Area"
          ].filter(location => 
            currentDestinationField === 'from' 
              ? location !== cabFormData.toDestination 
              : location !== cabFormData.fromDestination
          ).map((location) => (
            <div 
              key={location} 
              className="destination-item"
              onClick={() => {
                setCabFormData(prev => ({
                  ...prev,
                  [currentDestinationField === 'from' ? 'fromDestination' : 'toDestination']: location
                }));
                setIsDestinationDialogOpen(false);
              }}>
              <div className="destination-city">{location}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return ( 
    <div className="cabs-container">
      <div className="cab-search-section">
        <div className="cab-search-fields">
          <div className="location-fields">
            <div className="from-field"
              onClick={() => {
                setCurrentDestinationField('from');
                setIsDestinationDialogOpen(true);
              }}>
              <label>From</label>
              <div className="city-display">
                <h2>{cabFormData?.fromDestination}</h2>
              </div>
            </div>

            <div className="swap-icon">
              <IoSwapHorizontal onClick={() => setCabFormData((prev) => ({ 
                  fromDestination: prev?.toDestination, 
                  toDestination: prev?.fromDestination 
                }))}/>
            </div>

            <div className="to-field"
              onClick={() => {
                setCurrentDestinationField('to');
                setIsDestinationDialogOpen(true);
              }}>
              <label>To</label>
              <div className="city-display">
                <h2>{cabFormData?.toDestination}</h2>
              </div>
            </div>
          </div>

          <div className="cab-date-field">
            <FaCalendarAlt className="input-icon"/>
            <input type="date" placeholder="Journey Date" value={cabDate}
              onChange={(e) => setCabDate(e.target.value)}/>
          </div>

          <div className="cab-time-field">
            <FaCalendarAlt className="input-icon"/>
            <input type="time"  placeholder="Pickup Time"  value={cabTime}
              onChange={(e) => setCabTime(e.target.value)}/>
          </div>

          <div className="cab-passengers-field">
            <FaUsers className="input-icon"/>
            <input  type="number"  placeholder="Passengers"  value={cabPassengers}
              onChange={(e) => setCabPassengers(parseInt(e.target.value) || 1)} 
              min="1"/>
          </div>

          <button className="search-cabs-btn">Search Cabs</button>
        </div>
      </div>

      <div className="cab-types-section">
        <h2>Cab Types</h2>
        <div className="cab-types-grid">
          {CAB_TYPES.map((cabType, index) => (
            <div 
              key={index} 
              className={`cab-type-card ${selectedCabType === cabType.name ? 'selected' :''}`}
              onClick={() => setSelectedCabType(cabType.name)}>
              <img src={cabType.image} alt={cabType.name} className="cab-type-image"/>
              <div className="cab-type-overlay">
                <h3>{cabType.name}</h3>
                <p>{cabType.description}</p>
                {selectedCabType === cabType.name && (
                  <div className="selected-indicator">Selected</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="popular-routes-section">
        <h2>Popular Cab Routes</h2>
        <div className="routes-grid">
          {CAB_ROUTES.map((route, index) => (
            <div key={index} className="route-card">
              <div className="route-header">
                <div className="route-from">{route.from}</div>
                <span className="route-separator">→</span>
                <div className="route-to">{route.to}</div>
              </div>
              <div className="route-details">
                <div className="route-duration">Duration: {route.duration}</div>
                <div className="route-price">Price: {route.price}</div>
                <div className="route-type">Cab Type: {route.type}</div>
              </div>
              <button className="book-route-btn">Book Now</button>
            </div>
          ))}
        </div>
      </div>

      {isDestinationDialogOpen && renderCabDestinationDialog()}
    </div>
  );
};

// credit card
const renderCreditCardTab = () => {
return (
  <div className="credit-card-container">
    <div className="credit-card-search-section">
      <div className="credit-card-fields">
        <div className="card-purpose-field">
          <FaCreditCard className="input-icon"/>
          <select 
            value={creditCardFormData.purpose}
            onChange={(e) => setCreditCardFormData(prev => ({
              ...prev,
              purpose: e.target.value
            }))}
            className="purpose-select"
          >
            <option value="">Select Card Purpose</option>
            {CARD_PURPOSES.map(purpose => (
              <option key={purpose} value={purpose}>{purpose}</option>
            ))}
          </select>
        </div>

        <button className="search-cards-btn">Find Best Cards</button>
      </div>
    </div>

    <div className="credit-card-types-section">
      <h2>Recommended Credit Cards</h2>
      <div className="credit-card-grid">
        {CREDIT_CARD_TYPES.map((cardType, index) => (
          <div 
            key={index} 
            className={`credit-card-card ${creditCardFormData.cardType === cardType.name ? 'selected' : ''}`}
            onClick={() => setCreditCardFormData(prev => ({
              ...prev,
              cardType: cardType.name
            }))}
          >
            <img src={cardType.image} alt={cardType.name} className="credit-card-image"/>
            <div className="credit-card-overlay">
              <h3>{cardType.name}</h3>
              <p>{cardType.description}</p>
              <div className="card-details">
                <p>Annual Fee: {cardType.annualFee}</p>
                <div className="card-benefits">
                  <strong>Benefits:</strong>
                  <ul>
                    {cardType.benefits.map((benefit, i) => (
                      <li key={i}>{benefit}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {creditCardFormData.cardType === cardType.name && (
                <div className="selected-indicator">Selected</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="credit-card-comparison-section">
      <h2>Compare Credit Cards</h2>
      <table className="credit-card-comparison-table">
        <thead>
          <tr>
            <th>Card Name</th>
            <th>Annual Fee</th>
            <th>Key Benefits</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {CREDIT_CARD_TYPES.map((cardType, index) => (
            <tr key={index}>
              <td>{cardType.name}</td>
              <td>{cardType.annualFee}</td>
              <td>
                <ul>
                  {cardType.benefits.map((benefit, i) => (
                    <li key={i}>{benefit}</li>
                  ))}
                </ul>
              </td>
              <td>
                <button className="apply-card-btn">Apply Now</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
};

// travel
const rendertravelCardTab = () => {
return (
  <div className="travel-insurance-container">
    <div className="insurance-search-section">
      <div className="insurance-search-fields">
        <div className="destination-field">
          <FaGlobeAmericas className="input-icon"/>
          <select 
            value={insuranceFormData.destination}
            onChange={(e) => setInsuranceFormData(prev => ({
              ...prev,
              destination: e.target.value
            }))}
            className="destination-select">
            <option value="">Select Destination</option>
            {DESTINATIONSS.map(dest => (
              <option key={dest} value={dest}>{dest}</option>
            ))}
          </select>
        </div>

        <div className="duration-field">
          <FaCalendarAlt className="input-icon"/>
          <select 
            value={insuranceFormData.travelDuration}
            onChange={(e) => setInsuranceFormData(prev => ({
              ...prev,
              travelDuration: e.target.value
            }))}
            className="duration-select">
            <option value="">Select Trip Duration</option>
            {TRAVEL_DURATIONS.map(duration => (
              <option key={duration} value={duration}>{duration}</option>
            ))}
          </select>
        </div>

        <div className="travelers-field">
          <FaUsers className="input-icon"/>
          <input type="number" placeholder="Number of Travelers"
           value={insuranceFormData.travelers}
            onChange={(e) => setInsuranceFormData(prev => ({
              ...prev,
              travelers: parseInt(e.target.value) || 1
            }))}
            min="1"
            max="10"/>
        </div>

        <button className="search-insurance-btn">Find Best Plans</button>
      </div>
    </div>

    <div className="insurance-types-section">
      <h2>Recommended Travel Insurance Plans</h2>
      <div className="insurance-grid">
        {TRAVEL_INSURANCE_PLANS.map((plan, index) => (
          <div 
            key={index} 
            className={`insurance-card ${insuranceFormData.coverageType === plan.name ? 'selected' : ''}`}
            onClick={() => setInsuranceFormData(prev => ({
              ...prev,
              coverageType: plan.name
            }))}
          >
            <img src={plan.image} alt={plan.name} className="insurance-image"/>
            <div className="insurance-overlay">
              <h3>{plan.name}</h3>
              <p>{plan.description}</p>
              <div className="insurance-details">
                <p>Price Range: {plan.price}</p>
                <div className="insurance-coverage">
                  <strong>Coverage Includes:</strong>
                  <ul>
                    {plan.coverage.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <p>Best For: {plan.bestFor}</p>
              </div>
              {insuranceFormData.coverageType === plan.name && (
                <div className="selected-indicator">Selected</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="insurance-comparison-section">
      <h2>Compare Travel Insurance Plans</h2>
      <table className="insurance-comparison-table">
        <thead>
          <tr>
            <th>Plan Name</th>
            <th>Price Range</th>
            <th>Key Coverage</th>
            <th>Best For</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {TRAVEL_INSURANCE_PLANS.map((plan, index) => (
            <tr key={index}>
              <td>{plan.name}</td>
              <td>{plan.price}</td>
              <td>
                <ul>
                  {plan.coverage.slice(0, 3).map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                  {plan.coverage.length > 3 && <li>... and more</li>}
                </ul>
              </td>
              <td>{plan.bestFor}</td>
              <td>
                <button className="buy-insurance-btn">Buy Now</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
};


return (
  <div className="booking-container">
    <div className="tabs-nav"> 
      {['Flights', 'Hotels', 'Homestays & Villas', 'Holiday Packages', 'Trains', 'Buses', 'Cabs', 'Credit Card & Currency', 'Travel Insurance'].map((tab) => (
        <div key={tab} 
          className={`tab-item ${activeTab === tab ? 'active' : ''}`}
          onClick={() => setActiveTab(tab)}>
          {tab === 'Flights' && <FaPlane className="tab-icon" style={{ color: activeTab === 'Flights' ? "#2196f3" : "inherit" }}/>}
          {tab === 'Hotels' && <FaHotel className="tab-icon" style={{ color: activeTab === 'Hotels' ? "#2196f3" : "inherit" }}/>}
          {tab === 'Homestays & Villas' && <FaHome className="tab-icon" style={{ color: activeTab === 'Homestays & Villas' ? "#2196f3" : "inherit" }}/>}
          {tab === 'Holiday Packages' && <FaUmbrella className="tab-icon" style={{ color: activeTab === 'Holiday Packages' ? "#2196f3" : "inherit" }}/>}
          {tab === 'Trains' && <FaTrain className="tab-icon"   style={{ color: activeTab === 'Trains' ? "#2196f3" : "inherit" }}/>}
          {tab === 'Buses' && <FaBus className="tab-icon"   style={{ color: activeTab === 'Buses' ? "#2196f3" : "inherit" }}/>}
          {tab === 'Cabs' && <FaTaxi className="tab-icon"  style={{ color: activeTab === 'Cabs' ? "#2196f3" : "inherit" }}/>}
          {tab === 'Credit Card & Currency' && <FaCreditCard className="tab-icon" style={{ color: activeTab === 'Credit Card & Currency' ? "#2196f3" : "inherit" }}/>}
          {tab === 'Travel Insurance' && <FaShieldAlt className="tab-icon" style={{ color: activeTab === 'Travel Insurance' ? "#2196f3" : "inherit" }}/>}
          <span style={{ color: activeTab === tab ? "#2196f3" : "inherit" }}>{tab}</span>
        </div>
      ))}
    </div>

    {activeTab === 'Flights' && renderFlightsTab()}
    {activeTab === 'Hotels' && renderHotelsTab()}
    {activeTab === 'Homestays & Villas' && renderHomestaysTab()}
    {activeTab === 'Holiday Packages' && renderHolidayPackagesTab()}
    {activeTab === 'Trains' && renderTrainsTab()}
    {activeTab === 'Buses' && renderBusesTab()}
    {activeTab === 'Cabs' && renderCabsTab()} 
    {activeTab === 'Credit Card & Currency' && renderCreditCardTab()}  
    {activeTab === 'Travel Insurance' && rendertravelCardTab()}  
    
    </div>
);
}
export default HomeTab;