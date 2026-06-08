import {
  useState,
  useContext,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  ProductContext,
} from "../context/ProductContext";

import {
  OrderContext,
} from "../context/OrderContext";

import {
  LocationContext,
} from "../context/LocationContext";

import {
  CouponContext,
} from "../context/CouponContext";

import "../styles/Checkout.css";

function Checkout() {
  const navigate =
    useNavigate();

  const { cart } =
    useContext(ProductContext);

  const { placeOrder } =
    useContext(OrderContext);

  const { location } =
    useContext(LocationContext);

  const {
    appliedCoupon,
    getDiscountAmount,
    getFinalAmount,
  } = useContext(CouponContext);

  const [paymentMethod,
    setPaymentMethod] =
    useState("COD");

  const [formData,
    setFormData] =
    useState({
      name: "",
      email: "",
      phone: "",
      address: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const totalPrice =
    cart.reduce(
      (total, item) =>
        total +
        item.price *
          item.quantity,
      0
    );

  const discountAmount =
    getDiscountAmount(totalPrice);

  const finalAmount =
    getFinalAmount(totalPrice);

  const handleSubmit = (e) => {
    e.preventDefault();

    const orderData = {
      customer: formData,
      items: cart,
      totalPrice,
      discountAmount,
      finalAmount,
      coupon:
        appliedCoupon?.code ||
        "No Coupon",
      paymentMethod,
      location,
    };

    placeOrder(orderData);

    navigate("/success");
  };

  return (
    <div className="checkout-container">
      <div className="checkout-left">
        <h1>
          Checkout
        </h1>

        <form
          onSubmit={handleSubmit}
          className="checkout-form"
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            required
            value={formData.phone}
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Delivery Address"
            rows="5"
            required
            value={formData.address}
            onChange={handleChange}
          />

          <div className="checkout-location-box">
            <strong>
              Delivery City:
            </strong>

            <span>
              📍 {location}
            </span>
          </div>

          <h3>
            Payment Method
          </h3>

          <div className="payment-box">
            <label>
              <input
                type="radio"
                value="UPI"
                checked={
                  paymentMethod ===
                  "UPI"
                }
                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />
              UPI
            </label>

            <label>
              <input
                type="radio"
                value="Card"
                checked={
                  paymentMethod ===
                  "Card"
                }
                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />
              Credit Card
            </label>

            <label>
              <input
                type="radio"
                value="COD"
                checked={
                  paymentMethod ===
                  "COD"
                }
                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />
              Cash On Delivery
            </label>
          </div>

          <button
            type="submit"
            disabled={
              cart.length === 0
            }
          >
            Place Order
          </button>
        </form>
      </div>

      <div className="checkout-right">
        <h2>
          Order Summary
        </h2>

        {cart.length === 0 ? (
          <p>
            Your cart is empty.
          </p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="summary-item"
            >
              <span>
                {item.title}
              </span>

              <span>
                {item.quantity} × ₹
                {item.price}
              </span>
            </div>
          ))
        )}

        <hr />

        <h3>
          Total Items : {cart.length}
        </h3>

        <h3>
          Cart Total : ₹{totalPrice}
        </h3>

        <h3>
          Discount : - ₹
          {discountAmount}
        </h3>

        <h3>
          Coupon :{" "}
          {appliedCoupon?.code ||
            "No Coupon"}
        </h3>

        <h2>
          Final Amount :
          ₹{finalAmount}
        </h2>
      </div>
    </div>
  );
}

export default Checkout;