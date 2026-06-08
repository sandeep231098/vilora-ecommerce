import { useContext } from "react";

import minutesProducts from "../data/minutesProducts";
import { ProductContext } from "../context/ProductContext";
import { LocationContext } from "../context/LocationContext";

import "../styles/Minutes.css";

function Minutes() {
  const { addToCart } = useContext(ProductContext);
  const { location } = useContext(LocationContext);

  return (
    <div className="vilora-minutes-page">
      <section className="vilora-minutes-hero">
        <div>
          <span className="vilora-minutes-badge">
            ⚡ Vilora Minutes
          </span>

          <h1>
            Daily essentials delivered in minutes
          </h1>

          <p>
            Get groceries, snacks, beverages and daily needs delivered quickly to {location}.
          </p>
        </div>

        <div className="vilora-minutes-card">
          <h2>10-15 Min</h2>
          <p>Fast delivery near you</p>
        </div>
      </section>

      <section className="vilora-minutes-grid">
        {minutesProducts.map((product) => (
          <div
            key={product.id}
            className="vilora-minutes-product"
          >
            <img
              src={product.image}
              alt={product.title}
            />

            <div className="vilora-minutes-info">
              <span>{product.category}</span>

              <h3>{product.title}</h3>

              <p>₹{product.price}</p>

              <small>
                ⚡ Delivery in {product.deliveryTime}
              </small>

              <button
                onClick={() =>
                  addToCart({
                    ...product,
                    rating: 4.5,
                    reviews: 40,
                  })
                }
              >
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Minutes;