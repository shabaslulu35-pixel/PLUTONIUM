import { useState } from "react";
import "./Navbar.css";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">PLUTONIUM</div>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#demo">Demo</a>
        </div>

        <div className="nav-actions">
          <button className="theme-btn" onClick={toggleDarkMode}>
            <img src="sun.svg" alt="toggle theme" className="theme-icon" />
          </button>
          <button className="sign-in-btn">Sign in</button>
          <button className="sign-up-btn">Sign up</button>
        </div>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          <img src="menu.svg" alt="menu" className="menu-icon" />
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
          <a href="#demo" onClick={() => setMenuOpen(false)}>Demo</a>
          <div className="mobile-actions">
            <button className="sign-in-btn">Sign in</button>
            <button className="sign-up-btn">Sign up</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;