import {
  useContext,
  useEffect,
  useRef,
} from "react";

import { Link } from "react-router-dom";

import { gsap } from "gsap";

import { ProductContext } from "../context/ProductContext";

import "../styles/OrderSuccess.css";

function OrderSuccess() {
  const { clearCart } =
    useContext(ProductContext);

  const successRef =
    useRef();

  useEffect(() => {
    clearCart();

    gsap.from(
      successRef.current,
      {
        scale: 0.5,
        opacity: 0,
        duration: 1,
        ease:
          "back.out(1.7)",
      }
    );
  }, []);

  return (
    <div
      className="success-container"
      ref={successRef}
    >
      <div className="success-card">
        <div className="success-icon">
          ✅
        </div>

        <h1>
          Order Placed
          Successfully
        </h1>

        <p>
          Thank you for shopping
          with ShopHub.
        </p>

        <p>
          Your order has been
          confirmed and will be
          delivered soon.
        </p>

        <Link to="/products">
          <button>
            Continue Shopping
          </button>
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccess;