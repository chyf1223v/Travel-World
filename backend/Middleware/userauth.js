const express = require("express");
const jwt = require("jsonwebtoken");

module.exports.isLoggedIn = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ mssg: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token.split(" ")[1], "admin1234567890"); 
    req.user = decoded;
    next(); 
  } catch (error) {
    return res.status(400).json({ mssg: "Invalid token." });}
};

module.exports.isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ mssg: "Access denied. Admins only." });
  }
  next();
};
