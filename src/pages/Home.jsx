import { useEffect, useRef, useContext } from "react";
import { gsap } from "gsap";
import { Link } from "react-router-dom";

import { ProductContext } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";

import "../styles/Home.css";
import TrustHighlights from "../components/TrustHighlights";

function Home() {
  const { products } = useContext(ProductContext);

  const featuredProducts = products.slice(0, 4);

  const categoryRef = useRef();
  const featureRef = useRef();

  const customerRef = useRef();
  const orderRef = useRef();
  const productRef = useRef();
  const reviewRef = useRef();

  useEffect(() => {
    if (categoryRef.current) {
      gsap.from(categoryRef.current.children, {
        opacity: 0,
        y: 30,
        stagger: 0.12,
        duration: 0.7,
        delay: 0.2,
      });
    }

    if (featureRef.current) {
      gsap.from(featureRef.current.children, {
        opacity: 0,
        y: 60,
        stagger: 0.2,
        duration: 1,
        delay: 0.4,
      });
    }

    const animateCounter = (ref, endValue) => {
      if (!ref.current) return;

      const obj = { value: 0 };

      gsap.to(obj, {
        value: endValue,
        duration: 2,
        ease: "power1.out",
        onUpdate: () => {
          ref.current.innerText =
            Math.floor(obj.value).toLocaleString() + "+";
        },
      });
    };

    animateCounter(customerRef, 10000);
    animateCounter(orderRef, 5000);
    animateCounter(productRef, 500);
    animateCounter(reviewRef, 99);
  }, []);

  return (
    <>
      <section className="home-wrapper">
        <div className="home-hero">
          <div className="hero-left">
            <span className="hero-badge">
              New Season Sale
            </span>

            <h1>VILORA</h1>

            <div className="vilora-branding">
  <img
    src="/vilora-logo.png"
    alt="Vilora Logo"
    className="vilora-brand-logo"
  />

  <div className="vilora-brand-text">
    <p>PREMIUM E-COMMERCE EXPERIENCE</p>

    <span>
      Built from scratch by 𝔖𝔦𝔫𝔤𝔥, ℛ.
    </span>
  </div>
</div>

            <p>
              More Than Shopping. Discover premium products,
              smart deals and modern lifestyle essentials in
              one place.
            </p>

            <Link to="/products">
              <button>
                Explore Collection
              </button>
            </Link>
          </div>

          <div className="hero-right">
            <div className="promo-card main-promo">
              <h2>
                Big Shopping Days
              </h2>

              <p>
                Up to 60% off on mobiles, fashion,
                watches and accessories.
              </p>

              <Link to="/products">
                <button>Shop Now</button>
              </Link>
            </div>

            <div className="promo-small">
              <div>
                <h3>Smart Deals</h3>
                <p>Best picks daily</p>
              </div>

              <div>
                <h3>Fast Delivery</h3>
                <p>Quick doorstep shipping</p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="category-row"
          ref={categoryRef}
        >
          <Link
            to="/products"
            className="category-card"
          >
            <span>📱</span>
            <p>Mobiles</p>
          </Link>

          <Link
            to="/products"
            className="category-card"
          >
            <span>💻</span>
            <p>Laptops</p>
          </Link>

          <Link
            to="/products"
            className="category-card"
          >
            <span>👟</span>
            <p>Fashion</p>
          </Link>

          <Link
            to="/products"
            className="category-card"
          >
            <span>🎧</span>
            <p>Headphones</p>
          </Link>

          <Link
            to="/products"
            className="category-card"
          >
            <span>⌚</span>
            <p>Watches</p>
          </Link>
        </div>
      </section>

      <section className="features">
        <h2>Why Shop With Us?</h2>

        <div
          className="feature-grid"
          ref={featureRef}
        >
          <div className="feature-card">
            <h3>🚚 Fast Delivery</h3>
            <p>Get products delivered quickly.</p>
          </div>

          <div className="feature-card">
            <h3>🔒 Secure Payment</h3>
            <p>Safe and trusted transactions.</p>
          </div>

          <div className="feature-card">
            <h3>⭐ Premium Quality</h3>
            <p>Carefully selected products.</p>
          </div>

          <div className="feature-card">
            <h3>💰 Best Prices</h3>
            <p>Great deals every day.</p>
          </div>
        </div>
        <TrustHighlights />
      </section>

      <section className="stats">
        <h2>Our Achievements</h2>

        <div className="stats-grid">
          <div className="stat-card">
            <h3 ref={customerRef}>0</h3>
            <p>Happy Customers</p>
          </div>

          <div className="stat-card">
            <h3 ref={orderRef}>0</h3>
            <p>Orders Delivered</p>
          </div>

          <div className="stat-card">
            <h3 ref={productRef}>0</h3>
            <p>Products</p>
          </div>

          <div className="stat-card">
            <h3 ref={reviewRef}>0</h3>
            <p>Positive Reviews</p>
          </div>
        </div>
      </section>

      <section className="featured-products">
        <h2>Featured Products</h2>

        <div className="featured-grid">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        <Link to="/products">
          <button className="view-all-btn">
            View All Products
          </button>
        </Link>
      </section>
    </>
  );
}

export default Home;