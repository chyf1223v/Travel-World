import React, { useState } from "react";
import "./Signup.css";
import axios from "axios";

const Signup = ({ setShowModal }) => {
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    try {
      const signupData = {
        name: signupName,
        email: signupEmail,
        password: signupPassword,
      };

      await axios.post("http://localhost:3000/user/user-signed-in", signupData);
      console.log("Signup successful:", signupData);

      // Clear form after submission
      setSignupName("");
      setSignupEmail("");
      setSignupPassword("");

      // Close modal after signup
      setShowModal(false);
    } catch (error) {
      console.error("Signup error:", error.response?.data || error.message);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <span className="close-button" onClick={() => setShowModal(false)}>
          &times;
        </span>
        <div className="auth-container">
          <h2>Sign Up</h2>
          <form onSubmit={handleSignupSubmit}>
            <input
              type="text"
              placeholder="Enter your name"
              value={signupName}
              onChange={(e) => setSignupName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Enter your email"
              value={signupEmail}
              onChange={(e) => setSignupEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Enter your password"
              value={signupPassword}
              onChange={(e) => setSignupPassword(e.target.value)}
              required
            />

            <button type="submit">Sign Up</button>

            <p onClick={() => setShowModal(false)}>Already have an account? Sign In</p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
