import React from 'react';
import { NavLink } from 'react-router-dom';

const Header = ({ currentUser, onLoginClick, onRegisterClick, onLogout }) => {
  return (
    <header className="header">
      <div className="header-container"> 
        <div className="logo">
        <img class='logo-img1' src='https://res.cloudinary.com/debtibyco/image/upload/v1761387070/E-waste_logo1_fhscjs.png'/>
          <NavLink to="/" className="logo-link">
            <h1>e-Track</h1>
            <span className="tagline">E-Waste Solutions</span>
          </NavLink>
        </div>
        
        <nav className="navigation">
          <NavLink to="/" className="nav-link" end>
            Home
          </NavLink>
          {currentUser && (
            <>
              <NavLink to="/submit" className="nav-link">
                Submit E-Waste
              </NavLink>
              <NavLink to="/mysubmissions" className="nav-link">
                My Submissions
              </NavLink>
            </>
          )}
          <NavLink to="/leaderboard" className="nav-link">
            Leaderboard
          </NavLink>
        </nav>

        <div className="user-actions">
          {currentUser ? (
            <div className="user-info">
              <span className="welcome-text">Welcome, {currentUser.username}!</span>
              <button onClick={onLogout} className="logout-btn">
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <button onClick={onLoginClick} className="login-btn">
                Login
              </button>
              <button onClick={onRegisterClick} className="register-btn">
                Register
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;



