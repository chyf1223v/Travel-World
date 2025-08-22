const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    default: null,
  },
  email: {
    type: String,
    default: null,
    unique: true,
  },
  password: {
    type: String,
    default: null,
  },
  role: {
    type: String,
    enum: ["user", "admin"], 
    default: "user",
  }
}, { timestamps: true });

const User = mongoose.model("userModel", UserSchema);


// bus schema
const BookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "userModel",
    required: true,
  },
  bookingType: {
    type: String,
    default: "bus",
  },
  source: {
    type: String,
    required: true,
  },
  destination: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  passengers: {
    type: Number,
    required: true,
    min: 1,
  },
  class: {
    type: String,
    enum: ["All Classes", "Standard", "Deluxe", "Luxury AC", "Sleeper Coach", "Volvo"],
    default: "All Classes",
  },
  price: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ["confirmed", "cancelled"],
    default: "confirmed"
  }
}, { timestamps: true });

const Booking = mongoose.model("Booking", BookingSchema);


// train schema
const TrainBookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "userModel",
    required: true,
  },
  bookingType: {
    type: String,
    default: "bus",
  },
  source: {
    type: String,
    required: true,
  },
  destination: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  passengers: {
    type: Number,
    required: true,
    min: 1,
  },
  class: {
    type: String,
    enum: ["All Classes", "Standard", "Deluxe", "Luxury AC", "Sleeper Coach", "Volvo"],
    default: "All Classes",
  },
  price: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ["confirmed", "cancelled"],
    default: "confirmed"
  }
}, { timestamps: true });

const TrainBooking = mongoose.model("TrainBooking", TrainBookingSchema);


// flight booking
const FlightBookingSchema = new mongoose.Schema({
  from: {
    type: String,
    required: true,
  },
  to: {
    type: String,
    required: true,
  },
  travelDate: {
    type: Date,
    required: true,
  },
  flightClass: {
    type: String,
    enum: ["Economy", "Business", "First"],
    default: "Economy",
  },
  passengers: {
    type: Number,
    required: true,
    min: 1,
    max: 10,
  },
  price: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ["confirmed", "cancelled"],
    default: "confirmed",
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "userModel",
    required: true,
  }
}, { timestamps: true });

const FlightBooking = mongoose.model("FlightBooking", FlightBookingSchema);


module.exports = {User,Booking,TrainBooking,FlightBooking};