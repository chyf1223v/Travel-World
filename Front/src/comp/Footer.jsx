import React from "react";
import { FaFacebook, FaTwitter, FaYoutube, FaTelegram } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-logo">
          <img
            src="https://assets.upgrad.com/1961/_next/static/media/upgrad-header-logo.325f003e.svg"
            alt="Logo"
          />
        </div>

        <div className="footer-description">
          <p className="tagline">Building Careers of Tomorrow</p>
          <p className="connect-text">Stay Connected with Us</p>
        </div>

        <div className="footer-icons">
          <span className="icon facebook"><FaFacebook /></span>
          <span className="icon twitter"><FaTwitter /></span>
          <span className="icon youtube"><FaYoutube /></span>
          <span className="icon telegram"><FaTelegram /></span>
        </div>
      </div>

      <hr />

      <div className="footer-grid">
        <div className="column">
          <h3>upGrad</h3>
          <p>Careers</p>
          <p>Support</p>
          <p>For Teams</p>
          <p>For Business</p>
        </div>

        <div className="column">
          <h3>upGrad</h3>
          <p>Careers</p>
          <p>Support</p>
          <p>For Teams</p>
          <p>For Business</p>
        </div>

        <div className="column">
          <h3>upGrad</h3>
          <p>Careers</p>
          <p>Support</p>
          <p>For Teams</p>
          <p>For Business</p>
        </div>
        
        <div className="column">
          <h3>upGrad</h3>
          <p>Careers</p>
          <p>Support</p>
          <p>For Teams</p>
          <p>For Business</p>
        </div>
      </div>

      <hr />
      <p className="copyright">© 2025 Upgrad. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
