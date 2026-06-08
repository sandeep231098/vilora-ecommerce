import { useParams } from "react-router-dom";

import {
  useContext,
  useEffect,
  useRef,
} from "react";

import { gsap } from "gsap";

import { ProductContext } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";
import ReviewSection from "../components/ReviewSection";

import "../styles/ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const {
    products,
    addToCart,
    addToWishlist,
  } = useContext(ProductContext);

  const detailsRef = useRef();
  const relatedRef = useRef();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const relatedProducts = product
    ? products
        .filter(
          (item) =>
            item.category === product.category &&
            item.id !== product.id
        )
        .slice(0, 4)
    : [];

  useEffect(() => {
    if (detailsRef.current) {
      gsap.from(detailsRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
      });
    }

    if (relatedRef.current) {
      gsap.from(relatedRef.current.children, {
        opacity: 0,
        y: 60,
        stagger: 0.2,
        duration: 1,
        delay: 0.4,
      });
    }
  }, [id]);

  if (!product) {
    return (
      <h1
        style={{
          textAlign: "center",
          marginTop: "50px",
        }}
      >
        Product Not Found
      </h1>
    );
  }

  return (
    <>
      <div
        className="details-container"
        ref={detailsRef}
      >
        <div className="details-image">
          <img
            src={product.image}
            alt={product.title}
          />
        </div>

        <div className="details-content">
          <span className="category-badge">
            {product.category}
          </span>

          <h1>{product.title}</h1>

          <h2>₹{product.price}</h2>

          <div className="rating">
            ⭐ {product.rating || 4.5}
            <span>
              ({product.reviews || 50} Reviews)
            </span>
          </div>

          <p>
            Premium quality product with modern design,
            excellent performance and durable build quality.
            Perfect for everyday use.
          </p>

          <div className="details-buttons">
            <button
              className="cart-btn"
              onClick={() => addToCart(product)}
            >
              Add To Cart
            </button>

            <button
              className="wish-btn"
              onClick={() => addToWishlist(product)}
            >
              ❤️ Wishlist
            </button>
          </div>
        </div>
      </div>

      <ReviewSection productId={product.id} />

      {relatedProducts.length > 0 && (
        <section className="related-section">
          <h2>You May Also Like</h2>

          <div
            className="related-grid"
            ref={relatedRef}
          >
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default ProductDetails;