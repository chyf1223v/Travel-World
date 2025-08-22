import React, { useState, useEffect } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { FaPlane, FaHotel, FaHome, FaGift, FaTrain, FaBus, FaTaxi, FaMoneyBillWave, FaShieldAlt, FaSearch, FaTimes, FaBars, FaUser, FaCog, FaSignOutAlt, FaTachometerAlt, FaEnvelope, FaIdCard, FaEdit, FaCheck, FaTrash, FaExclamationTriangle , FaEye,FaEyeSlash  } from "react-icons/fa";
import "./Navbar.css";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Navbar = () => {
  const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);
  const [currentForm, setCurrentForm] = useState("login");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [userName, setUserName] = useState("");
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [profileFormData, setProfileFormData] = useState({
    name: "",
    email: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    const checkLoggedInStatus = () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (user && user.name) {
        setIsLoggedIn(true);
        setUserRole(user.role || "user");
        setUserName(user.name);
        setUserProfile(user);
        setProfileFormData({
          name: user.name || "",
          email: user.email || "",
        });
      }
    };

    checkLoggedInStatus();
    
    const handleClickOutside = (event) => {
      const profileElement = document.querySelector(".user-profile");
      if (profileElement && !profileElement.contains(event.target)) {
        setShowUserDropdown(false);
      }
    };
    
    document.addEventListener("mousedown", handleClickOutside);
    
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleOffcanvas = () => {
    setIsOffcanvasOpen(!isOffcanvasOpen);
  };

  const toggleUserDropdown = () => {
    setShowUserDropdown(!showUserDropdown);
  };

  
  const toggleLoginPasswordVisibility = () => {
    setShowLoginPassword(!showLoginPassword);
  };

  const toggleSignupPasswordVisibility = () => {
    setShowSignupPassword(!showSignupPassword);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    try {
      const loginData = {
        email: loginEmail,
        password: loginPassword,
      };

      const response = await axios.post("http://localhost:3000/user/user-loged-in", loginData);

      if (!response.data) {
        throw new Error("Invalid response received from API");
      }

      const { role = "user", name = "User", email, token, createdAt, _id } = response.data;
      
      const userData = { role, name, email, token, createdAt, _id };
      localStorage.setItem("user", JSON.stringify(userData));

      setIsLoggedIn(true);
      setUserRole(role);
      setUserName(name);
      setUserProfile(userData);
      setProfileFormData({
        name: name || "",
        email: email || "",
      });

      toast.success(`Login successful! Welcome back, ${name}`, {
        position: "top-right",
        autoClose: 3000,
      });

      setLoginEmail("");
      setLoginPassword("");
      setShowModal(false);

      if (role === "admin") {
        navigate("/adminpanel");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);

      toast.error(
        error.response?.data?.message || "Invalid email or password. Please try again.",
        {
          position: "top-right",
          autoClose: 3000,
        }
      );
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const signupData = {
        name: signupName,
        email: signupEmail,
        password: signupPassword,
      };

      const response = await axios.post("http://localhost:3000/user/user-signed-in", signupData);
      
      toast.success("Signup successful! Please log in.", {
        position: "top-right",
        autoClose: 3000,
      });

      setSignupName("");
      setSignupEmail("");
      setSignupPassword("");
      
      setCurrentForm("login");
    } catch (error) {
      toast.error(error.response?.data?.message || "This account is already registered!", {
        position: "top-right",
        autoClose: 3000,
      });
      console.error("Signup error:", error.response?.data || error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    
    setIsLoggedIn(false);
    setUserRole(null);
    setUserName("");
    setShowUserDropdown(false);
    setUserProfile(null);
    
    toast.success("Logged out successfully!", {
      position: "top-right",
      autoClose: 3000,
    });
    
    navigate("/");
  };

  const showProfile = () => {
    setShowUserDropdown(false);
    setShowProfileModal(true);
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileFormData({
      ...profileFormData,
      [name]: value,
    });
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    
    try {
      const token = userProfile.token;
      
      const response = await axios.put("http://localhost:3000/user/update-profile",profileFormData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      // Update local storage with new user data
      const updatedUser = {
        ...userProfile,
        name: profileFormData.name,
        email: profileFormData.email,
      };
      
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUserProfile(updatedUser);
      setUserName(updatedUser.name);
      setIsEditingProfile(false);
      
      toast.success("Profile updated successfully!", {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (error) {
      console.error("Update profile error:", error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Failed to update profile", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const toggleDeleteConfirmation = () => {
    setShowDeleteConfirmation(!showDeleteConfirmation);
    setDeleteConfirmText("");
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirmText !== "DELETE") {
      toast.error("Please type DELETE to confirm account deletion", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }
    
    try {
      const token = userProfile.token;
      
      await axios.delete("http://localhost:3000/user/delete-account", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: {
          userId: userProfile._id || userProfile.id, 
        }
      });
      
      localStorage.removeItem("user");
      
      setIsLoggedIn(false);
      setUserRole(null);
      setUserName("");
      setShowUserDropdown(false);
      setUserProfile(null);
      setShowProfileModal(false);
      setShowDeleteConfirmation(false);
      
      toast.success("Account deleted successfully!", {
        position: "top-right",
        autoClose: 3000,
      });
      
      navigate("/");
    } catch (error) {
      console.error("Delete account error:", error.response?.data || error.message);
      
      const errorMessage = error.response?.data?.message || 
                           "Failed to delete account. Please try again later.";
      
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const menuItems = [
    { icon: <FaPlane/>, text: <>Flights<br/>Booking</>, path: "/flights", isActive: true },
    { icon: <FaHotel/>, text: <>Hotels<br/>Booking</>, path: "/hotels"},
    { icon: <FaHome/>, text: <>Homestays <br /> & Villas</>, path: "/homestays"},
    { icon: <FaGift/>, text: <>Holiday <br /> Packages</>, path: "/packages"},
    { icon: <FaTrain/>, text: <>Trains<br/>Booking</>, path: "/trains"},
    { icon: <FaBus/>, text: <>Buses<br/>Booking</>, path: "/buses"},
    { icon: <FaTaxi/>, text: <>Cabs<br/>Booking</>, path: "/cabs"},
    { icon: <FaMoneyBillWave/>, text: <>Credit Card <br /> & Currency</>, path: "/forex"},
    { icon: <FaShieldAlt/>, text: <>Travel <br /> Insurance</>, path: "/insurance"},
  ];

  const getDashboardLink = () => {
    if (userRole === "admin") {
      return (
        <Link to="/adminpanel" className="dropdown-item">
          <FaCog className="dropdown-icon"/>
          Admin Dashboard
        </Link>
      );
    } else {
      return (
        <Link to="/dashboard" className="dropdown-item">
          <FaTachometerAlt className="dropdown-icon"/>
          User Dashboard
        </Link>
      );
    }
  };

  return (
    <>
      <div className="navbar-container">
        <nav className="navbar">
          <div className="navbar-left">
            <div className="logo">
              <Link to="/">
                <img src="https://assets.upgrad.com/1961/_next/static/media/upgrad-header-logo.325f003e.svg" alt="Logo"/>
              </Link>
            </div>

            <div className="search-box">
              <input type="text" placeholder="Explore Courses"/>
              <button className="search-btn">
                <FaSearch/>
              </button>
            </div>
          </div>

          <div className="navbar-right">
            {isLoggedIn ? (
              <div className="user-profile">
                <div className="profile-container" onClick={toggleUserDropdown}>
                  <FaUser className="profile-icon"/>
                  <span className="user-name">{userName}</span>
                </div>
                
                {showUserDropdown && (
                  <div className="user-dropdown">
                    {getDashboardLink()}
                    <button onClick={showProfile} className="dropdown-item">
                      <FaUser className="dropdown-icon"/>
                      My Profile
                    </button>
                    <div className="dropdown-divider"></div>
                    <button onClick={handleLogout} className="dropdown-item logout-btn">
                      <FaSignOutAlt className="dropdown-icon"/>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button className="login-btn" onClick={() => setShowModal(true)}>
                Login
              </button>
            )}
          </div>

          <div className="offcanvas-toggler" onClick={toggleOffcanvas}>
            <FaBars size={24}/>
          </div>
        </nav>
      </div>

      <div className="main-menu-container">
        <div className="main-menu">
          <ul className="menu-items">
            {menuItems.map((item, index) => (
              <li key={index} className={item.isActive ? "active" : ""}>
                <Link to={item.path}>
                  <span className="menu-icon">
                    {item.icon}
                  </span>
                  <span className="menu-text">{item.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`offcanvas-menu ${isOffcanvasOpen ? "open" : ""}`}>
        <div className="offcanvas-header">
          <div className="logo">
            <Link to="/" onClick={toggleOffcanvas}>
              <img
                src="https://assets.upgrad.com/1961/_next/static/media/upgrad-header-logo.325f003e.svg" alt="Logo"/>
            </Link>
          </div>
          <button className="close-btn" onClick={toggleOffcanvas}>
            <FaTimes size={20}/>
          </button>
        </div>

        <div className="offcanvas-user-section">
          {isLoggedIn ? (
            <div className="offcanvas-profile">
              <div className="profile-info">
                <FaUser className="profile-icon"/>
                <span className="user-name">{userName}</span>
              </div>
              <div className="profile-actions">
                {userRole === "admin" ? (
                  <Link to="/adminpanel" className="offcanvas-link" onClick={toggleOffcanvas}>
                    <FaCog className="dropdown-icon"/>
                    Admin Dashboard
                  </Link>
                ) : (
                  <Link to="/dashboard" className="offcanvas-link" onClick={toggleOffcanvas}>
                    <FaTachometerAlt className="dropdown-icon"/>
                    User Dashboard
                  </Link>
                  

                  
                )}
                <button onClick={() => { 
                  showProfile();
                  toggleOffcanvas();
                }} className="offcanvas-link">
                  <FaUser className="dropdown-icon"/>
                  My Profile
                </button>
                <button onClick={handleLogout} className="logout-btn">
                  <FaSignOutAlt className="dropdown-icon"/>
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <button className="offcanvas-login-btn" onClick={() => {
              setShowModal(true);
              toggleOffcanvas();
            }}>
              Login / Sign Up
            </button>
          )}
        </div>

        <ul className="offcanvas-items">
          {menuItems.map((item, index) => (
            <li key={index} className={item.isActive ? "active" : ""}>
              <Link to={item.path} onClick={toggleOffcanvas}>
                <span className="menu-icon">
                  {item.icon}
                </span>
                <span className="menu-text">{item.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className={`offcanvas-overlay ${isOffcanvasOpen ? "open" : ""}`} onClick={toggleOffcanvas}></div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <span className="close-button" onClick={() => setShowModal(false)}>
              &times;
            </span>
            <div className="auth-container">
              <h2>{currentForm === "login" ? "Login" : "Sign Up"}</h2>
              {currentForm === "login" ? (
                <form onSubmit={handleLoginSubmit}>
                  <input type="email"  placeholder="Enter email" value={loginEmail} 
                    onChange={(e) => setLoginEmail(e.target.value)}  required/>

                  <input type={showLoginPassword ? "text" : "password"} placeholder="Enter password" 
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}  
                      maxLength={8}  minLength={8} required/>

                    <button type="button" className="password-toggle-btn"
                      onClick={toggleLoginPasswordVisibility}
                      tabIndex="-1">
                      {showLoginPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>

                  <button type="submit">Sign In</button>

                  <p onClick={() => setCurrentForm("signup")}>
                    Don't have an account? Sign Up
                  </p>
                </form>
              ) : (
                <form onSubmit={handleSignupSubmit}>
                  <input type="text" placeholder="Name" value={signupName}
                    onChange={(e) => setSignupName(e.target.value)} required/>

                  <input type="email" placeholder="Enter email"  value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}  required/>
                
                  <input type="password"  placeholder="Enter password"  value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}  maxLength={8} minLength={8} required/>

                  <button type="submit">Sign Up</button>

                  <p onClick={() => setCurrentForm("login")}>
                    Already have an account? Sign In
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {showProfileModal && userProfile && (
        <div className="modal-overlay">
          <div className="modal-content profile-modal">
            <span className="close-button" onClick={() => {
              setShowProfileModal(false);
              setIsEditingProfile(false);
              setShowDeleteConfirmation(false);
            }}>
              &times;
            </span>
            <div className="profile-modal-container">
              <div className="profile-modal-header">
                <h2>My Profile</h2>
                {!isEditingProfile ? (
                  <button className="edit-profile-btn" onClick={() => setIsEditingProfile(true)}>
                    <FaEdit/> Edit
                  </button>
                ) : (
                  <div className="profile-edit-actions">
                    <button 
                      className="cancel-edit-btn" 
                      onClick={() => {
                        setIsEditingProfile(false);
                        setProfileFormData({
                          name: userProfile.name || "",
                          email: userProfile.email || ""
                        });
                      }}
                    >
                      <FaTimes/> Cancel
                    </button>
                    <button className="save-profile-btn" onClick={handleProfileUpdate}>
                      <FaCheck/> Save
                    </button>
                  </div>
                )}
              </div>

              <div className="profile-avatar">
                <div className="avatar-circle">
                  <FaUser size={40}/>
                </div>
              </div>

              {!isEditingProfile ? (
                <div className="profile-info-container">
                  <div className="profile-info-item">
                    <div className="profile-info-icon">
                      <FaIdCard/>
                    </div>
                    <div className="profile-info-details">
                      <span className="profile-info-label">Name</span>
                      <span className="profile-info-value">{userProfile.name}</span>
                    </div>
                  </div>

                  <div className="profile-info-item">
                    <div className="profile-info-icon">
                      <FaEnvelope/>
                    </div>
                    <div className="profile-info-details">
                      <span className="profile-info-label">Email</span>
                      <span className="profile-info-value">{userProfile.email}</span>
                    </div>
                  </div>

                  <div className="profile-danger-zone">
                    <button 
                      className="delete-account-btn"
                      onClick={toggleDeleteConfirmation}>
                      <FaTrash/> Delete Account
                    </button>
                  </div>
                </div>
              ) : (
                <form className="profile-edit-form">
                  <div className="profile-form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name"
                      value={profileFormData.name}
                      onChange={handleProfileChange}
                      required/>
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email"
                      value={profileFormData.email}
                      onChange={handleProfileChange}
                      required/>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {showDeleteConfirmation && (
        <div className="modal-overlay">
          <div className="modal-content delete-confirmation-modal">
            <span className="close-button" onClick={toggleDeleteConfirmation}>
              &times;
            </span>
            <div className="delete-confirmation-container">
              <div className="delete-warning-icon">
                <FaExclamationTriangle size={50} color="#ff4d4f"/>
              </div>
              <h2>Delete Account</h2>
              <p className="delete-warning-text">
                Are you sure you want to delete your account? This action cannot be undone and will permanently delete all your data from our database.
              </p>
              <div className="delete-confirmation-input">
                <p>Please type <strong>DELETE</strong> to confirm:</p>
                
                <input
                  type="text"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="Type DELETE to confirm"/>
              </div>

              <div className="delete-confirmation-actions">
                <button 
                  className="cancel-delete-btn"
                  onClick={toggleDeleteConfirmation}>
                  Cancel
                </button>

                <button 
                  className="confirm-delete-btn"
                  onClick={handleDeleteAccount}
                  disabled={deleteConfirmText !== "DELETE"}>
                  Delete My Account
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ToastContainer/>
      <Outlet/>
    </>
  );
};

export default Navbar;