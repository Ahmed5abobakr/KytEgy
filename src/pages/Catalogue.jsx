  import { useEffect } from "react";

import "./Catalogue.css";

import fries from "../assets/French-Fries.webp";
import beans from "../assets/Beans.webp";
import peas from "../assets/Peas.webp";
import broccoli from "../assets/Boroccoli.webp";
import cauliflower from "../assets/Cauliflower.webp";
import artichoke from "../assets/ARTICHOKES.webp";
import okra from "../assets/OKRA.webp";
import strawberries from "../assets/Strawberries.webp";
import blueberries from "../assets/BLUEBERRIES.webp";
import mango from "../assets/Mango.webp";

export default function Catalogue() {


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
    <section className="catalogue">

      <div className="catalogue-header fade-in">

        <h1>Product Portfolio</h1>
        <p>
          The listed produce are frozen and can be made in custom specifications.
          Each fruit or vegetable has different gradings according to the
          company’s requested specifications. All produce is consciously
          sourced & ethically packed.
        </p>
      </div>

      {/* FROZEN VEGETABLES */}
      <h2 className="category-title fade-in">
Frozen Vegetables</h2>

      <Product
        title="French Fries"
        img={fries}
        text="Premium frozen French fries sourced from the best virgin farms in the south of Egypt. Expertly cut in multiple sizes (7x7mm, 9x9mm, 10x10mm) and available in all specification grades (AAA, AA, A, AB)."
      />

      <Product
        title="Beans"
        img={beans}
        text="High-quality frozen beans expertly harvested and timely frozen to ensure premium quality in every bean. Available in custom specifications for international markets."
        reverse
      />

      <Product
        title="Peas"
        img={peas}
        text="Sweet and tender frozen garden peas, harvested at ideal ripeness and individually quick-frozen (IQF) to capture their fresh flavor, vibrant color, and nutritional value."
      />

      <Product
        title="Broccoli"
        img={broccoli}
        text="Frozen broccoli harvested and timely frozen to preserve its freshness and nutritional value for extended storage."
        reverse
      />

      <Product
        title="Cauliflower"
        img={cauliflower}
        text="High-quality frozen cauliflower florets harvested at their prime and rapidly frozen to maintain crisp texture and natural color."
      />

      <Product
        title="Artichokes"
        img={artichoke}
        text="Premium frozen artichoke hearts harvested at peak tenderness and quickly frozen to preserve delicate flavor and texture."
        reverse
      />

      <Product
        title="Okra"
        img={okra}
        text="Frozen okra harvested and rapidly frozen to preserve freshness and nutritional value. Available in custom specifications."
      />

      {/* FROZEN FRUITS */}
      <h2 className="category-title">Frozen Fruits</h2>

      <Product
        title="Strawberries"
        img={strawberries}
        text="Premium Festival and Fortuna strawberries picked at peak ripeness and individually quick-frozen (IQF) to retain sweetness, color, and nutritional value."
        reverse
      />

      <Product
        title="Blueberries"
        img={blueberries}
        text="Harvested at optimal ripeness and individually quick-frozen (IQF) to preserve natural sweetness and nutritional value."
      />

      <Product
        title="Mango"
        img={mango}
        text="Egypt’s famous mango harvested and instant quick-frozen to preserve its incomparable taste and sweetness."
        reverse
      />

    </section>
  );
}

/* Reusable Component */
function Product({ title, text, img, reverse }) {
  return (
    <div className={`product fade-in ${reverse ? "reverse" : ""}`}>

      <div className="product-text">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>

      <div className="product-img">
        <img src={img} alt={title} />
      </div>
    </div>
  );
}
