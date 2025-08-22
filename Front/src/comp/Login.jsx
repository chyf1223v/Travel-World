import React, { useState } from "react";
import "./Login.css";
import axios from "axios";

const Login = () => {
  const [currentForm, setCurrentForm] = useState("login");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const loginData = {
        email: loginEmail,
        password: loginPassword,
      };
      await axios.post("http://localhost:3000/user/user-loged-in", loginData);
      console.log("Login successful:", loginData);

      setLoginEmail("");
      setLoginPassword("");
      setShowModal(false);
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
    }
  };

  return (
    <>
        <div className="modal-overlay">
          <div className="modal-content">
            <span className="close-button" onClick={() => setShowModal(false)}>
              &times;
            </span>
            <div className="auth-container">
              <h2>{currentForm === "login" ? "Login" : "Sign Up"}</h2>
              {currentForm === "login" ? (
                <form onSubmit={handleLoginSubmit}>
                  <input
                    type="email"
                    placeholder="Enter email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                  />

                  <input
                    type="password"
                    placeholder="Enter password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                  />

                  <button type="submit">Sign In</button>

                  <p onClick={() => setCurrentForm("signup")}>
                    Don't have an account? Sign Up
                  </p>
                </form>
              ) : null}
            </div>
          </div>
        </div>
    </>
  );
};

export default Login;
