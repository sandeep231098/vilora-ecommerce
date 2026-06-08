import { useContext } from "react";
import { Link } from "react-router-dom";

import { ProductContext } from "../context/ProductContext";

import "../styles/Cart.css";

function Wishlist() {
  const {
    wishlist,
    removeFromWishlist,
  } = useContext(ProductContext);

  if (wishlist.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-icon">❤️</div>

        <h1>Your Wishlist is Empty</h1>

        <p>
          Save your favourite products here and shop them later.
        </p>

        <Link to="/products">
          <button>
            Explore Products
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Wishlist ❤️</h1>

      {wishlist.map((item) => (
        <div
          key={item.id}
          className="cart-item"
        >
          <img
            src={item.image}
            alt={item.title}
          />

          <div>
            <h3>{item.title}</h3>

            <p>₹{item.price}</p>

            <button
              onClick={() =>
                removeFromWishlist(item.id)
              }
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Wishlist;