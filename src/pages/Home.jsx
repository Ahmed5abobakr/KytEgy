import React from "react";
import { useEffect, useRef } from "react";
import { FaStar, FaHandshake, FaHeadset } from "react-icons/fa";
import "./Home.css";
import { Link } from "react-router-dom";

import fries from "../assets/French-Fries.webp";
import beans from "../assets/Beans.webp";
import peas from "../assets/Peas.webp";
import broccoli from "../assets/Boroccoli.webp";
import strawberries from "../assets/Strawberries.webp";
import mango from "../assets/Mango.webp";
import ISO from "../assets/ISO.png";
import FoodExport from "../assets/food-export.png";
import aboutImg1 from "../assets/about-frozen-vegetables.webp";
import aboutImg2 from "../assets/frozen-vegetables.jpg";


export default function Home() {
const sectionsRef = useRef([]);
const cardsRef = useRef([]);




useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target); // يظهر مرة واحدة
        }
      });
    },
    { threshold: 0.15 }
  );

  sectionsRef.current.forEach((section) => {
    if (section) observer.observe(section);
  });

  return () => observer.disconnect();
}, []);


  const featureData = [
    {
      icon: <FaStar />,
      title: "High Quality Products",
      description:
        "Our team strives to secure the top premium products from the most sustainable & reliable sources.",
    },
    {
      icon: <FaHandshake />,
      title: "Trusted Suppliers",
      description:
        "Skilled professional qualify the suppliers basis very strict qualification process both for farms & processing sites.",
    },
    {
      icon: <FaHeadset />,
      title: "Customer Service",
      description:
        "KYT provides its customers with world class customer service, on time agile communication, & the best customer experience along the whole trading process.",
    },
  ];
  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <h1>KYT</h1>
        <h2>A Partner To Trust</h2>
        <p>
          Global supplier of Egyptian frozen produce, KYT delivers end-to-end
          customized solutions. <br />
          Backed by 25+ years expertise and rigorous 4-stage quality control for
          reliable partnerships
        </p>

<div className="hero-buttons">
  <Link to="/about" className="btn">
    About Us
  </Link>

  <Link to="/contact" className="btn outline">
    Contact Us
  </Link>
</div>

      </section>

      {/* FEATURES */}
    <section className="features">
      {featureData.map((feature, index) => (
        <div
          className="feature-card"
          key={index}
          ref={(el) => (cardsRef.current[index] = el)}
        >
          <div className="feature-icon">{feature.icon}</div>
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>
      ))}
    </section>

      {/* ABOUT US */}
    <section
  className="about fade-section"
  ref={(el) => (sectionsRef.current[0] = el)}
>

      <div className="about-content">
        {/* LEFT - Text */}
        <div className="about-text">
          <h2>About Us</h2>
          <h3>KYT</h3>
          <p>
            KYT aims to provide international businesses with reliable access to premium quality products from Egypt and showcase the best of Egypt’s agriculture potential & processing know-how, with clear understanding of international markets needs.
          </p>
          <p>
            Building lasting business partnerships through exceptional customer service, clear & professional communication, & unwavering integrity. Creating sustainable trade opportunities that benefit end-to-end process partners.
          </p>
          <button>Learn More</button>
        </div>

        {/* RIGHT - Images */}
        <div className="about-images">
          <div className="image-stack">
            <img src={aboutImg1} alt="About 1" className="img1" />
            <img src={aboutImg2} alt="About 2" className="img2" />
          </div>
        </div>
      </div>
    </section>

      {/* EGYPT ADVANTAGE */}
      <section className="advantage">
         <div className="container">
        <h2>Egypt's Competitive Advantage</h2>
        <p>
Historically, Egypt Is Known As An Agricultural Land; With The River Nile & Multiple Irrigation Resources, New Infrastructure For Agriculture & Expansion Of Cultivated Lands, Mild Weather Across The Year, Egypt Is Becoming A Main Source For Growing & Processing Of Fruits & Vegetables Across The Year. Fruits & Vegetables Processing Industry Advanced Significantly The Past Years Putting Egypt On The Global Map As A Main Supplier In This Category.
        </p>
        <p>
In Addition To The Quality & Taste Of The Crops From Egyptian Lands, Egypt Stands Out With A Premium Location Amidst All Trade Routes To All Continents, With Access To Several Ports On The Mediterranean & Red Sea Serving All Major Global Ports In Optimized Transit Time. Egypt Had Also Invested Heavily In Multiple Free Trade Agreements That Help Its Products To Access Most Of The Global Markets With Preferential Tariff, Which Consequently Helps Our Customers To Have The Most Affordable Prices For Their Markets.
        </p>
        </div>
      </section>

      {/* SERVICES */}
    <section
  className="services fade-section"
  ref={(el) => (sectionsRef.current[1] = el)}
>

      <div className="services-container">
        <div className="services-text">
          <h2>Services</h2>
          <p>
            WITH OUR GLOBAL MINDSET & THROUGH EXPERIENCE IN INTERNATIONAL TRADE,
            WE UNDERSTAND THAT EACH MARKET IS DIFFERENT...
          </p>

          <div className="services-grid">
            <div>Frozen Vegetables & Fruits Supply</div>
            <div>Customized Product Specifications</div>
            <div>Packaging Development</div>
            <div>End To End Logistics Solutions</div>
          </div>
        </div>

        <div className="services-images">
          <img src={ISO} alt="ISO" />
          <img src={FoodExport} alt="Food Export" />
        </div>
      </div>
    </section>


      {/* HOME CATEGORIES */}
<section className="home-categories">
  <h2>Frozen Vegetables</h2>

  <div className="category-grid">
    <div className="category-card">
      <img src={fries} alt="French Fries" />
      <h4>French Fries</h4>
      <Link to="/catalogue" className="read-more">Read More</Link>
    </div>

    <div className="category-card">
      <img src={beans} alt="Beans" />
      <h4>Beans</h4>
      <Link to="/catalogue" className="read-more">Read More</Link>
    </div>

    <div className="category-card">
      <img src={peas} alt="Peas" />
      <h4>Peas</h4>
      <Link to="/catalogue" className="read-more">Read More</Link>
    </div>

    <div className="category-card">
      <img src={broccoli} alt="Broccoli" />
      <h4>Broccoli</h4>
      <Link to="/catalogue" className="read-more">Read More</Link>
    </div>
  </div>

  <h2 className="mt">Frozen Fruits</h2>

  <div className="category-grid">
    <div className="category-card">
      <img src={strawberries} alt="Strawberries" />
      <h4>Strawberries</h4>
      <Link to="/catalogue" className="read-more">Read More</Link>
    </div>

    <div className="category-card">
      <img src={mango} alt="Mango" />
      <h4>Mango</h4>
      <Link to="/catalogue" className="read-more">Read More</Link>
    </div>
  </div>
</section>


      {/* QUALITY */}
<section
  id="quality-process"
  className="quality fade-section"
  ref={(el) => (sectionsRef.current[2] = el)}
>


      <div className="quality-container">

        {/* LEFT CONTENT */}
        <div className="quality-content">
          <h2>Our Quality Process</h2>

          <p className="quality-intro">
            Quality : We take quality very seriously; our company is equipped with
            top QMS overlooking all our operations; all our contracted farms &
            factories are qualified basis strict quality control process ensuring
            they acquire all needed certifications & processes.
          </p>

          <ul className="quality-list">
            <li>
              Our quality team works directly with farms to secure the best crops
              for processing and ensure full traceability & compliance.
            </li>
            <li>
              Second quality checkpoint starts upon receiving raw materials in
              factories, ensuring optimal condition before processing.
            </li>
            <li>
              Along production lines, continuous quality checks ensure health,
              safety, and sustainability compliance.
            </li>
            <li>
              Final checkpoint covers packaging, weight, appearance & temperature,
              with full batch quality reports produced.
            </li>
          </ul>
        </div>

        {/* RIGHT IMAGES */}
        <div className="quality-images">
          {/* <img src={img1} alt="Quality Control" /> */}
          {/* <img src={img2} alt="Processing" /> */}
        </div>

      </div>
    </section>

      {/* PRODUCT PORTFOLIO */}
      <section className="portfolio">
        <h2>Product Portfolio</h2>
        <p>
THE LISTED PRODUCE ARE FROZEN, AND CAN BE MADE IN CUSTOM SPECIFICATIONS;
EACH FRUIT OR VEGETABLE HAS DIFFERENT GRADINGS ACCORDING TO THE
COMPANY’S REQUESTED SPECIFICATIONS.
ALL PRODUCE IS CONSCIOUSLY SOURCED & ETHICALLY PACKED.
        </p>
      </section>
      {/* VALUES & VISION */}
    <section
  className="values-vision fade-section"
  ref={(el) => (sectionsRef.current[3] = el)}
>

      <div className="values-container">

        {/* LEFT CONTENT */}
        <div className="values-content">
          <h2>Our Values</h2>

          <div className="values-grid">
            <div>Experience & Expertise</div>
            <div>Agility & Efficiency</div>
            <div>Customer Centric Approach</div>
            <div>Integrity & Trust</div>
            <div>Global Mindset</div>
            <div>Sustainability & Responsibility</div>
          </div>

          <div className="vision">
            <h2>Our Vision</h2>
            <p>
              To become a leading global export & trading hub for frozen Fruits &
              Vegetables, recognized for reliability, efficiency, and superior
              customer experience.
            </p>
          </div>

          <div className="brand-story">
            <h2>The Brand Story</h2>
            <p>
              KYT is a tweak of <strong>Kite</strong>. With the simplest structure,
              a kite can reach the highest horizons.
            </p>
            <p>
              Like a kite, our organization is smartly and efficiently built to
              capture opportunities.
            </p>
          </div>
        </div>

        {/* RIGHT IMAGES (اختياري) */}
        <div className="values-images">
          {/* حط أي صور هنا */}
          {/* <img src={img1} alt="Brand" /> */}
          {/* <img src={img2} alt="Quality" /> */}
        </div>

      </div>
    </section>


    </div>
  );
}
