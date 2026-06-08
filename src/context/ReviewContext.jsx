import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

export const ReviewContext = createContext();

function ReviewProvider({ children }) {
  const [reviews, setReviews] = useState(() => {
    const savedReviews =
      localStorage.getItem("viloraReviews");

    return savedReviews
      ? JSON.parse(savedReviews)
      : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "viloraReviews",
      JSON.stringify(reviews)
    );
  }, [reviews]);

  const addReview = (reviewData) => {
    const newReview = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      ...reviewData,
    };

    setReviews((prev) => [
      newReview,
      ...prev,
    ]);

    toast.success("Review Added");
  };

  const getProductReviews = (productId) => {
    return reviews.filter(
      (review) =>
        review.productId === Number(productId)
    );
  };

  const getAverageRating = (productId) => {
    const productReviews =
      getProductReviews(productId);

    if (productReviews.length === 0) {
      return null;
    }

    const total = productReviews.reduce(
      (sum, review) =>
        sum + Number(review.rating),
      0
    );

    return (
      total / productReviews.length
    ).toFixed(1);
  };

  return (
    <ReviewContext.Provider
      value={{
        reviews,
        addReview,
        getProductReviews,
        getAverageRating,
      }}
    >
      {children}
    </ReviewContext.Provider>
  );
}

export default ReviewProvider;