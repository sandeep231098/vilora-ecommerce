import "../styles/ProductCard.css";

import { motion } from "framer-motion";
import { useContext } from "react";
import { Link } from "react-router-dom";

import { ProductContext } from "../context/ProductContext";

function ProductCard({ product }) {
  const {
    deleteProduct,
    addToCart,
    addToWishlist,
  } = useContext(ProductContext);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="product-card"
    >
      <button
        className="wishlist-btn"
        onClick={() => addToWishlist(product)}
      >
        ❤️
      </button>

      <img src={product.image} alt={product.title} />

      <h3>{product.title}</h3>

      <div className="rating-box">
        ⭐ {product.rating || 4.5}
        <span>({product.reviews || 50} reviews)</span>
      </div>

      <p>₹{product.price}</p>

      <div className="product-card-actions">
        <button
          className="add-cart-btn"
          onClick={() => addToCart(product)}
        >
          Add To Cart
        </button>

        <Link to={`/product/${product.id}`}>
          <button className="view-btn">Details</button>
        </Link>

        <Link to={`/edit/${product.id}`}>
          <button className="edit-btn">Edit</button>
        </Link>

        <button
          className="delete-btn"
          onClick={() => deleteProduct(product.id)}
        >
          Delete
        </button>
      </div>
    </motion.div>
  );
}

export default ProductCard;