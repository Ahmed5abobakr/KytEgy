import "./ContactUs.css";
  import { useEffect } from "react";
import {
  FaLinkedinIn,FaFacebookF,FaInstagram,FaMapMarkerAlt,FaPhoneAlt,FaEnvelope, FaPaperPlane,
} from "react-icons/fa";

export default function ContactUs() {




useEffect(() => {
  const elements = document.querySelectorAll(".fade-in");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}, []);

  return (
    <section className="contact-page">

    <h1 className="contact-title fade-in">Contact Us</h1>

<div className="socials fade-in">
  <span><FaLinkedinIn /> LinkedIn</span>
  <span><FaFacebookF /> Facebook</span>
  <span><FaInstagram /> Instagram</span>
</div>


      <div className="contact-container">

        {/* Get In Touch */}
        <div className="contact-info fade-in">
          <h2><FaMapMarkerAlt /> Get In Touch</h2>


          {/* Map */}
          <div className="contact-map">
            <iframe
              title="KytEgy Location"
              src="https://www.google.com/maps?q=42%20Mohamed%20Kamel%20El%20Harouny%20Nasr%20City%20Cairo&output=embed"
              loading="lazy"
            ></iframe>
          </div>

<div className="info-block">
  <strong><FaMapMarkerAlt /> Meet Us</strong>
            <p>
              42 MOHAMED KAMEL EL HAROUNY ST.<br />
              6TH DISTRICT, NASR CITY, CAIRO
            </p>
          </div>

<div className="info-block">
  <strong><FaPhoneAlt /> Call Us</strong>
            <p>
              +20 10 90147774<br />
              +20 10 98110023
            </p>
          </div>
<div className="info-block">
  <strong><FaEnvelope /> Email Us</strong>
            <strong>Email Us</strong>
            <p>info@kyt-eg.com</p>
          </div>
        </div>

        {/* Form */}
        <div className="contact-form fade-in">
          <h2><FaPaperPlane /> Send Message</h2>


          <form>
            <div className="row">
              <input type="text" placeholder="First Name *" />
              <input type="text" placeholder="Last Name *" />
            </div>

            <input type="email" placeholder="Email *" />

            <textarea placeholder="Comment or Message"></textarea>

            <button type="submit">Submit</button>
          </form>
        </div>

      </div>
    </section>
  );
}
