import { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";

import "./Services.css";
import heroImgs from "../assets/advantage.jpg";
import heroImg from "../assets/frozen-vegetables.webp";
import qualityImg from "../assets/Mixed-Vegetables.webp";
import egyptImg from "../assets/ISO.png";

import fries from "../assets/French-Fries.webp";
import beans from "../assets/Beans.webp";
import peas from "../assets/Peas.webp";
import broccoli from "../assets/Boroccoli.webp";
import strawberries from "../assets/Strawberries.webp";
import mango from "../assets/Mango.webp";
import { FaLeaf, FaUsers, FaHeadset } from "react-icons/fa"; 
import useFadeInOnScroll from "../pagina/useFadeInOnScroll";

// ------------------
// Fade-in hook
// ------------------
import { useRef } from "react";





function useFadeIn() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry], obs) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return ref;
}

// ------------------
// Main Component
// ------------------
export default function Services() {
  const location = useLocation();
  
  useFadeInOnScroll(); // <--- شغّل الـ fade-in لجميع العناصر

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  return (
    <section className="services-page">

      {/* HERO */}
      <div className="hero" style={{ backgroundImage: `url(${heroImgs})` }}>
        <div className="hero-overlay"></div>
        <HeroContent />
      </div>

      {/* FEATURES */}
<div className="features">
  <Feature 
    title="High Quality Products" 
    text="Our team strives to secure top premium products from the most sustainable and reliable sources." 
    Icon={FaLeaf}
  />
  <Feature 
    title="Trusted Suppliers" 
    text="Skilled professionals qualify suppliers through strict processes for farms and processing sites." 
    Icon={FaUsers}
  />
  <Feature 
    title="Customer Service" 
    text="World-class customer service with agile communication throughout the entire trading process." 
    Icon={FaHeadset}
  />
</div>


      {/* ABOUT KYT */}
      <SplitSection 
        title="About KYT" 
        text="KYT aims to provide international businesses with reliable access to premium quality products from Egypt, showcasing the best of Egypt’s agriculture potential and processing know-how, while building lasting partnerships through integrity, communication, and sustainability." 
      />

      {/* EGYPT ADVANTAGE */}
      <SplitSection 
        title="Egypt's Competitive Advantage" 
        img={egyptImg} 
        reverse 
        text="Egypt is historically known as an agricultural land with the River Nile, multiple irrigation resources, mild weather year-round, and expanding cultivated lands. Its strategic location between major trade routes, access to Mediterranean and Red Sea ports, and extensive free trade agreements give Egyptian produce a global competitive edge." 
      />

      {/* SERVICES LIST */}
      <div className="services-list" id="services">
        <h2>Services</h2>
        <p>With our global mindset and experience in international trade, we run end-to-end customized projects tailored to each market.</p>
        <div className="service-items">
          <ServiceItem number="1" title="Frozen Vegetables & Fruits Supply" />
          <ServiceItem number="2" title="Customized Product Specifications" />
          <ServiceItem number="3" title="Packaging Development" />
          <ServiceItem number="4" title="End To End Logistics Solutions" />
        </div>
      </div>

      {/* QUALITY PROCESS */}
      <SplitSection 
        title="Our Quality Process" 
        img={qualityImg} 
        text="We operate with four main quality checkpoints: farm selection, raw material receiving, in-process production checks, and final packed product inspection. Each batch is traceable, compliant with international regulations, and supported with full quality reports." 
      />

      {/* PRODUCT PORTFOLIO */}
      <section className="portfolio" style={{ backgroundImage: `url(${heroImg})` }}>
        <div className="portfolio-overlay"></div>
        <PortfolioContent />
      </section>

      {/* HOME CATEGORIES */}
      <section className="home-categories">
        <h2 className="mt fade-in">Frozen Vegetables</h2>
        <div className="category-grid">
          <CategoryCard img={fries} title="French Fries" />
          <CategoryCard img={beans} title="Beans" />
          <CategoryCard img={peas} title="Peas" />
          <CategoryCard img={broccoli} title="Broccoli" />
        </div>

        <h2 className="mt fade-in">Frozen Fruits</h2>
        <div className="category-grid">
          <CategoryCard img={strawberries} title="Strawberries" />
          <CategoryCard img={mango} title="Mango" />
        </div>
      </section>
    </section>
  );
}

// ------------------
// Components
// ------------------

function HeroContent() {
  const fadeRef = useFadeIn();
  return (
    <div ref={fadeRef} className="hero-text fade-in">
      <h1>KYT</h1>
      <h2>A Partner To Trust</h2>
      <p>
        Global supplier of Egyptian frozen produce, KYT delivers end-to-end
        customized solutions backed by 25+ years of expertise and rigorous
        4-stage quality control for reliable partnerships.
      </p>

      <div className="hero-buttons">
        <Link to="/about" className="btn">About Us</Link>
        <Link to="/contact" className="btn outline">Contact Us</Link>
      </div>
    </div>
  );
}



function ServiceItem({ number, title }) {
  const fadeRef = useFadeIn();
  return (
    <div ref={fadeRef} className="service-item fade-in">
      <span>{number}</span>
      <h4>{title}</h4>
    </div>
  );
}

function SplitSection({ title, text, img, reverse }) {
  const fadeRef = useFadeIn();
  return (
    <div ref={fadeRef} className={`split fade-in ${reverse ? "reverse" : ""}`}>
      <div className="split-text">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      {img && <div className="split-img"><img src={img} alt={title} /></div>}
    </div>
  );
}

function CategoryCard({ img, title }) {
  const fadeRef = useFadeIn();
  return (
    <div ref={fadeRef} className="category-card fade-in">
      <img src={img} alt={title} />
      <h4>{title}</h4>
      <Link to="/catalogue" className="read-more">Read More</Link>
    </div>
  );
}

function PortfolioContent() {
  const fadeRef = useFadeIn();
  return (
    <div ref={fadeRef} className="portfolio-content fade-in">
      <h2>Product Portfolio</h2>
      <p>
        The listed produce are frozen and can be made in custom specifications. Each fruit or vegetable has different gradings according to the company’s requested specifications. All produce is consciously sourced and ethically packed.
      </p>
    </div>
  );
}

function Feature({ title, text, Icon }) {
  const fadeRef = useFadeIn();
  return (
    <div ref={fadeRef} className="feature fade-in">
      {Icon && <div className="feature-icon"><Icon size={40} color="#2ecc71" /></div>}
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}