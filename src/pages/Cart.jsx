import {
  createContext,
  useEffect,
  useState,
} from "react";

import toast from "react-hot-toast";

export const CouponContext =
  createContext();

const coupons = {
  VILORA10: 10,
  SAVE20: 20,
  NEWUSER: 15,
};

function CouponProvider({
  children,
}) {
  const [appliedCoupon, setAppliedCoupon] =
    useState(() => {
      const savedCoupon =
        localStorage.getItem(
          "viloraCoupon"
        );

      return savedCoupon
        ? JSON.parse(savedCoupon)
        : null;
    });

  useEffect(() => {
    localStorage.setItem(
      "viloraCoupon",
      JSON.stringify(appliedCoupon)
    );
  }, [appliedCoupon]);

  const applyCoupon = (code) => {
    const couponCode =
      code.toUpperCase();

    if (coupons[couponCode]) {
      setAppliedCoupon({
        code: couponCode,
        discount:
          coupons[couponCode],
      });

      toast.success(
        `${couponCode} Applied`
      );

      return;
    }

    toast.error(
      "Invalid Coupon Code"
    );
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);

    localStorage.removeItem(
      "viloraCoupon"
    );

    toast.success(
      "Coupon Removed"
    );
  };

  const getDiscountAmount = (
    total
  ) => {
    if (!appliedCoupon) {
      return 0;
    }

    return Math.floor(
      (total *
        appliedCoupon.discount) /
        100
    );
  };

  const getFinalAmount = (
    total
  ) => {
    return (
      total -
      getDiscountAmount(total)
    );
  };

  return (
    <CouponContext.Provider
      value={{
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        getDiscountAmount,
        getFinalAmount,
      }}
    >
      {children}
    </CouponContext.Provider>
  );
}

export default CouponProvider;