import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ isLoggedIn, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/signin');
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">🏢</div>
          <div className="logo-text">
            <div className="logo-title">HomeRent</div>
            <div className="logo-tagline">Find Your Dream Home</div>
          </div>
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link to="/" className="nav-link active">
              <span className="nav-icon">🏠</span>
              <span>Home</span>
            </Link>
          </li>
          <li>
            <Link to="/" className="nav-link">
              <span className="nav-icon">🏘️</span>
              <span>Properties</span>
            </Link>
          </li>
          <li>
            <Link to="/" className="nav-link">
              <span className="nav-icon">💼</span>
              <span>Services</span>
            </Link>
          </li>
          <li>
            <Link to="/about" className="nav-link">
              <span className="nav-icon">ℹ️</span>
              <span>About</span>
            </Link>
          </li>
          <li>
            <Link to="/" className="nav-link">
              <span className="nav-icon">✉️</span>
              <span>Contact</span>
            </Link>
          </li>
        </ul>
        <div className="navbar-actions">
          {isLoggedIn ? (
            <>
              <button className="user-btn">
                <span className="nav-icon">👤</span>
              </button>
              <button className="logout-btn-nav" onClick={handleLogout}>
                <span className="nav-icon">→</span>
                Logout
              </button>
            </>
          ) : (
            <Link to="/signin" className="signin-link">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

