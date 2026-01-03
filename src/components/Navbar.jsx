import { NavLink, Link } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";
import "./Navbar.css";
import logo from "../assets/navba.webp";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
    setMenuOpen(false); // يقفل المينيو بعد التنقل
  }, [location]);

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="social-icons">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaLinkedinIn /></a>
          <a href="#"><FaInstagram /></a>
        </div>

        <div className="contact-info">
          info@kyt-eg.com | +20 10 90147774
        </div>
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <Link to="/" className="logo">
          <img src={logo} alt="Kyt Eg Logo" />
        </Link>

        {/* Hamburger */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </div>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About Us</NavLink></li>
          <li><NavLink to="/services">Services</NavLink></li>
          <li><Link to="/#quality-process">Quality Process</Link></li>
          <li><NavLink to="/catalogue">Catalogue</NavLink></li>
          <li>
            <NavLink to="/contact" className="contact-btn">
              Contact Us
            </NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
}
