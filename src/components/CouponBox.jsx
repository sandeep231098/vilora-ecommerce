import {
  useContext,
  useState,
} from "react";

import { CouponContext } from "../context/CouponContext";

import "../styles/CouponBox.css";

function CouponBox({ totalPrice }) {
  const {
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    getDiscountAmount,
    getFinalAmount,
  } = useContext(CouponContext);

  const [couponCode, setCouponCode] =
    useState("");

  const handleApply = () => {
    if (!couponCode.trim()) {
      return;
    }

    applyCoupon(couponCode);

    setCouponCode("");
  };

  return (
    <div className="vilora-coupon-box">
      <h3>Apply Coupon 🎟️</h3>

      <div className="vilora-coupon-input-row">
        <input
          type="text"
          placeholder="Enter Coupon Code"
          value={couponCode}
          onChange={(e) =>
            setCouponCode(
              e.target.value
            )
          }
        />

        <button
          type="button"
          onClick={handleApply}
        >
          Apply
        </button>
      </div>

      <div className="vilora-coupon-suggestions">
        <span>VILORA10</span>
        <span>SAVE20</span>
        <span>NEWUSER</span>
      </div>

      {appliedCoupon && (
        <div className="vilora-applied-coupon">
          <div>
            <strong>
              {appliedCoupon.code}
            </strong>

            <p>
              {appliedCoupon.discount}% discount applied
            </p>
          </div>

          <button
            type="button"
            onClick={removeCoupon}
          >
            Remove
          </button>
        </div>
      )}

      <div className="vilora-coupon-summary">
        <p>
          <span>Cart Total</span>
          <strong>₹{totalPrice}</strong>
        </p>

        <p>
          <span>Discount</span>
          <strong>
            - ₹
            {getDiscountAmount(
              totalPrice
            )}
          </strong>
        </p>

        <h4>
          <span>Final Amount</span>
          <strong>
            ₹
            {getFinalAmount(
              totalPrice
            )}
          </strong>
        </h4>
      </div>
    </div>
  );
}

export default CouponBox;