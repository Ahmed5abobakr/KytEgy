import { useEffect } from "react";
import "./AboutUs.css";

import aboutImg from "../assets/frozen-vegetables.webp";
import servicesImg from "../assets/ISO.png";
import qualityImg from "../assets/food-export.png";

export default function AboutUs() {
  useEffect(() => {
    const sections = document.querySelectorAll(".fade-section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-page">

      {/* HEADER */}
      <div className="about-header fade-section">
        <h1>About Us</h1>
        <h2>KYT</h2>
      </div>

      {/* ABOUT KYT */}
      <AboutBlock
        title="About KYT"
        text="KYT aims to provide international businesses with reliable access to premium quality products from Egypt and showcase the best of Egypt’s agriculture potential & processing know how, with clear understanding of international markets needs. Building lasting business partnerships through exceptional customer service, clear & professional communication, & unwavering integrity."
        img={aboutImg}
      />

      {/* WHY KYT */}
      <section className="why-kyt fade-section">
        <div className="why-overlay"></div>

        <div className="why-content container">
          <h3>Why KYT</h3>
          <p>
            With more than 25 years of experience in international trade, logistics,
            and procurement, we ensure seamless, professional, and efficient
            partnerships worldwide.
          </p>

          <div className="why-cards">
            <div className="why-card">25+ Years Experience</div>
            <div className="why-card">End-to-End Solutions</div>
            <div className="why-card">Full Customization</div>
            <div className="why-card">Global Market Expertise</div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <AboutBlock
        title="Services"
        text="We provide frozen vegetables & fruits supply, customized product specifications, packaging development, and end-to-end logistics solutions tailored to each market."
        img={servicesImg}
      />

      {/* QUALITY */}
      <AboutBlock
        title="Our Quality Process"
        text="Our strict QMS follows four checkpoints: crop selection, raw material receiving, in-process production monitoring, and final packed product inspection. Every batch is fully traceable and compliant with international standards."
        img={qualityImg}
        reverse
      />
    </section>
  );
}

/* REUSABLE BLOCK */
function AboutBlock({ title, text, img, reverse }) {
  return (
    <div className={`about-block fade-section ${reverse ? "reverse" : ""}`}>
      <div className="about-text">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>

      <div className="about-img">
        <img src={img} alt={title} />
      </div>
    </div>
  );
}
