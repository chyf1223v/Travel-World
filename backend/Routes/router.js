const express = require("express");
const { Usersignup, Userlogin, updateProfile, deleteAccount, createBooking, getUserBookings, cancelBooking, trainBooking, flightBooking } = require("../controller/userController");
const { isLoggedIn, isAdmin } = require("../Middleware/userauth");
const router = express.Router();


router.post("/user-signed-in", Usersignup);
router.post("/user-loged-in",Userlogin);
router.put("/update-profile", isLoggedIn, updateProfile);
router.delete("/delete-account", isLoggedIn, deleteAccount);

router.get("/admin-dashboard", isLoggedIn, isAdmin, (req, res) => {
  res.json({ mssg: "Welcome Admin!" });
});

// booking bus

router.post("/create-booking", isLoggedIn, createBooking);
router.get("/bookings", isLoggedIn, getUserBookings);
router.put("/cancel-booking/:bookingId", isLoggedIn, cancelBooking);

// train booking
router.post("/train-booking", isLoggedIn,trainBooking);

// flight booking
router.post("/flight-booking",isLoggedIn,flightBooking);

module.exports = router;


 
