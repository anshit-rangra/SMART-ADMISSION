import React, { useState } from 'react';
import { FaRobot } from 'react-icons/fa';
import '../../styles/navbar.css';
import { NavLink } from 'react-router-dom';
import Cookies from 'js-cookie'

const Navbar = () => {
  const token = Cookies.get('token');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <FaRobot className="logo-icon" />
          <span>AI DocMaster</span>
        </div>
        
        <div className={`nav-links ${isMenuOpen ? 'nav-active' : ''}`}>
          <NavLink to="/">Home</NavLink>
          <NavLink to={token ? "/upload-file" : "/login"}>{token ? "Upload Document" : "Login here"}</NavLink>
          <NavLink to={token ? "/excel-file" : "/register"}>{token ? "Download Excel File" : "Register here"}</NavLink>
          <button
            onClick={() => {
              Cookies.remove('token');
              alert('Logged out successfully');
              window.location.reload();
            }}
            style={{
              display: token ? 'block' : 'none',
              background: '#AF9164',
              color: '#fff',
              border: '2px solid #AF9164',
              padding: '0.4rem 1rem',
              borderRadius: '50px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = '#9a7d51')}
            onMouseOut={(e) => (e.currentTarget.style.background = '#AF9164')}
          >
            Logout
          </button>
        </div>
        
        
        
        <div className="hamburger" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;