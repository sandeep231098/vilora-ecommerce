import {
  useContext,
  useState,
} from "react";

import { AuthContext } from "../context/AuthContext";
import { ReviewContext } from "../context/ReviewContext";

import "../styles/ReviewSection.css";

function ReviewSection({ productId }) {
  const { user } = useContext(AuthContext);

  const {
    addReview,
    getProductReviews,
    getAverageRating,
  } = useContext(ReviewContext);

  const productReviews =
    getProductReviews(productId);

  const averageRating =
    getAverageRating(productId);

  const [rating, setRating] =
    useState(5);

  const [comment, setComment] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addReview({
      productId: Number(productId),
      userName: user?.name || "Guest User",
      rating,
      comment,
    });

    setRating(5);
    setComment("");
  };

  return (
    <section className="vilora-review-section">
      <div className="vilora-review-header">
        <h2>Customer Reviews</h2>

        <p>
          ⭐ {averageRating || "No ratings yet"}
          {averageRating && (
            <span>
              {" "}
              ({productReviews.length} Reviews)
            </span>
          )}
        </p>
      </div>

      <form
        className="vilora-review-form"
        onSubmit={handleSubmit}
      >
        <select
          value={rating}
          onChange={(e) =>
            setRating(e.target.value)
          }
        >
          <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
          <option value="4">⭐⭐⭐⭐ Good</option>
          <option value="3">⭐⭐⭐ Average</option>
          <option value="2">⭐⭐ Poor</option>
          <option value="1">⭐ Bad</option>
        </select>

        <textarea
          placeholder="Write your review..."
          value={comment}
          required
          onChange={(e) =>
            setComment(e.target.value)
          }
        />

        <button type="submit">
          Submit Review
        </button>
      </form>

      <div className="vilora-review-list">
        {productReviews.length === 0 ? (
          <p className="vilora-no-review">
            No reviews yet. Be the first to review this product.
          </p>
        ) : (
          productReviews.map((review) => (
            <div
              key={review.id}
              className="vilora-review-card"
            >
              <div>
                <h4>{review.userName}</h4>
                <span>{review.date}</span>
              </div>

              <p className="vilora-review-stars">
                {"⭐".repeat(Number(review.rating))}
              </p>

              <p>{review.comment}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default ReviewSection;