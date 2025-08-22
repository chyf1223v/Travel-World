const {User, Booking,TrainBooking, FlightBooking} = require("../model/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports.Usersignup = async (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).send({ mssg: "User already exists" });
    }

    const hashpass = await bcrypt.hash(password, 5); 

    const newdata = await User.create({ email, password: hashpass, name, role: role || "user" });

    console.log("User signed up:", newdata);
    return res.status(200).send({ mssg: "Signup successful", newdata });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).send({ mssg: "Internal server error" }); 
  }
};

module.exports.Userlogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const found = await User.findOne({ email });
    if (!found) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, found.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { userId: found._id, role: found.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    console.log("User logged in:", found.email, "Role:", found.role);

    return res.status(200).json({
      message: "Login successful",
      role: found.role,
      name: found.name,
      email: found.email,
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { name, email } = req.body;
    
    if (!name && !email) {
      return res.status(400).json({ mssg: "No update data provided" });
    }
    
    if (email) {
      const existingUser = await User.findOne({ email, _id: { $ne: userId } });
      if (existingUser) {
        return res.status(400).json({ mssg: "Email already in use by another account" });
      }
    }
    
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: { name, email } },
      { new: true }
    );
    
    if (!updatedUser) {
      return res.status(404).json({ mssg: "User not found" });
    }
    
    return res.status(200).json({
      mssg: "Profile updated successfully",
      user: {
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role
      }
    });
    
  } catch (error) {
    console.error("Profile update error:", error);
    return res.status(500).json({ mssg: "Internal server error" });
  }
};

module.exports.deleteAccount = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    if (!userId) {
      return res.status(400).json({ mssg: "User ID not found" });
    }
    
    const deletedUser = await User.findByIdAndDelete(userId);
    
    if (!deletedUser) {
      return res.status(404).json({ mssg: "User not found" });
    }
    
    console.log("User account deleted:", deletedUser.email);
    return res.status(200).json({ mssg: "Account deleted successfully" });
    
  } catch (error) {
    console.error("Account deletion error:", error);
    return res.status(500).json({ mssg: "Internal server error" });
  }
};


// booking bus
module.exports.createBooking = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { bookingType, source, destination, date, passengers, class: travelClass, price } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ mssg: "User not found" });
    }

    const newBooking = await Booking.create({
      user: userId, 
      bookingType,
      source,
      destination,
      date,
      passengers: passengers || 1,
      class: travelClass,
      price
    });

    return res.status(201).json({
      mssg: "Booking created successfully",
      booking: newBooking
    });
  } catch (error) {
    console.error("Create booking error:", error);
    return res.status(500).json({ mssg: "Internal server error" });
  }
};

module.exports.getUserBookings = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const bookings = await Booking.find({ user: userId })
      .sort({ createdAt: -1 }); 
    
    return res.status(200).json({
      mssg: "Bookings retrieved successfully",
      bookings
    });
  } catch (error) {
    console.error("Get user bookings error:", error);
    return res.status(500).json({ mssg: "Internal server error" });
  }
};

module.exports.cancelBooking = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { bookingId } = req.params;
    
    const booking = await Booking.findOne({ _id: bookingId, user: userId });
    
    if (!booking) {
      return res.status(404).json({ mssg: "Booking not found or not authorized" });
    }
    
    booking.status = "cancelled";
    await booking.save();
    
    return res.status(200).json({
      mssg: "Booking cancelled successfully",
      booking
    });
  } catch (error) {
    console.error("Cancel booking error:", error);
    return res.status(500).json({ mssg: "Internal server error" });
  }
};



// train booking
module.exports.trainBooking = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { bookingType, source, destination, date, passengers, class: travelClass, price } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ mssg: "User not found" });
    }

    const newBooking = await TrainBooking.create({
      user: userId, 
      bookingType,
      source,
      destination,
      date,
      passengers: passengers || 1,
      class: travelClass,
      price
    });

    return res.status(201).json({
      mssg: "Booking created successfully",
      booking: newBooking
    });
  } catch (error) {
    console.error("Create booking error:", error);
    return res.status(500).json({ mssg: "Internal server error" });
  }
};

// flight booking
module.exports.flightBooking = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { bookingType, source, destination, date, passengers, class: travelClass, price } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ mssg: "User not found" });
    }

    const newBooking = await FlightBooking.create({
      user: userId, 
      bookingType,
      source,
      destination,
      date,
      travelClass,
      passengers: passengers || 1,
      price
    });

    return res.status(201).json({
      mssg: "Booking created successfully",
      booking: newBooking
    });
  } catch (error) {
    console.error("Create booking error:", error);
    return res.status(500).json({ mssg: "Internal server error" });
  }
};