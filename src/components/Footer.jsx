import { useEffect, useRef } from "react";
import { FaBuilding, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import "./Footer.css";
import logo from "../assets/footdown.png";

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          footerRef.current.classList.add("show");
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) observer.observe(footerRef.current);

    return () => {
      if (footerRef.current) observer.unobserve(footerRef.current);
    };
  }, []);

  return (
    <footer ref={footerRef} className="footer">
      <div className="footer-container">

        {/* Get In Touch Card */}
        <div className="get-in-touch-card">
          <h3>Get In Touch</h3>

          <div className="get-in-touch-content">
            {/* LEFT – Map */}
            <div className="get-in-touch-map">
              <iframe
                title="KytEgy Location"
                src="https://www.google.com/maps?q=42%20Mohamed%20Kamel%20El%20Harouny%20Nasr%20City%20Cairo&output=embed"
                loading="lazy"
              ></iframe>
            </div>

            {/* RIGHT – Info */}
            <div className="get-in-touch-info">
              <div className="footer-item">
                <span className="footer-icon"><FaMapMarkerAlt /></span>
                <div>
                  <strong>Meet Us</strong>
                  <p>42 MOHAMED KAMEL EL HAROUNY ST.<br />6TH DISTRICT, NASR CITY, CAIRO</p>
                </div>
              </div>

              <div className="footer-item">
                <span className="footer-icon"><FaPhoneAlt /></span>
                <div>
                  <strong>Call Us</strong>
                  <p>+20 10 90147774<br />+20 10 98110023</p>
                </div>
              </div>

              <div className="footer-item">
                <span className="footer-icon"><FaEnvelope /></span>
                <div>
                  <strong>Email Us</strong>
                  <p>info@kyt-eg.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Company Info Card */}
        <div className="footer-col">
          <h3>A Partner To Trust</h3>
          <div className="footer-coll">
            <div className="footer-col1">
              <div className="footdown">
              <img src={logo} alt="Kyt Eg Logo" />
              </div>
              <p><FaBuilding className="footer-icon" /> <strong>Kite Trading for Export</strong></p>
              <p><FaBuilding className="footer-icon" /> Commercial Register: 263275</p>
              <p><FaBuilding className="footer-icon" /> Tax Registration number: 773-049-649</p>
            </div>

            <div className="footer-col2">
              <p className="mt"><FaMapMarkerAlt className="footer-icon" /> Address: 42 MOHAMED KAMEL EL HAROUNY ST.<br />6TH DISTRICT, NASR CITY, CAIRO</p>
              <p><FaEnvelope className="footer-icon" /> Email: info@kyt-eg.com</p>
              <p><FaPhoneAlt className="footer-icon" /> Phone: +20 10 90147774 , +20 10 98110023</p>
            </div>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2025 KytEgy. All Rights Reserved.
      </div>
    </footer>
  );
}
