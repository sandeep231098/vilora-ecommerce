import { useContext } from "react";

import { ProductContext } from "../context/ProductContext";
import { OrderContext } from "../context/OrderContext";
import { ReviewContext } from "../context/ReviewContext";

import "../styles/AdminAnalytics.css";

function AdminAnalytics() {
  const {
    products,
    cart,
    wishlist,
  } = useContext(ProductContext);

  const { orders } =
    useContext(OrderContext);

  const { reviews } =
    useContext(ReviewContext);

  const totalRevenue = orders.reduce(
    (total, order) =>
      total +
      Number(
        order.finalAmount ||
          order.totalPrice ||
          0
      ),
    0
  );

  const averageOrderValue =
    orders.length > 0
      ? Math.floor(
          totalRevenue /
            orders.length
        )
      : 0;

  const categoryCount = {};

  products.forEach((product) => {
    categoryCount[product.category] =
      (categoryCount[
        product.category
      ] || 0) + 1;
  });

  const topCategory =
    Object.keys(categoryCount)
      .length > 0
      ? Object.entries(categoryCount)
          .sort((a, b) => b[1] - a[1])[0][0]
      : "N/A";

  const topRatedProduct =
    [...products].sort(
      (a, b) =>
        (b.rating || 0) -
        (a.rating || 0)
    )[0];

  return (
    <section className="vilora-admin-analytics">
      <div className="vilora-analytics-header">
        <h2>
          Business Analytics 📊
        </h2>

        <p>
          Quick overview of products,
          revenue, orders and customer activity.
        </p>
      </div>

      <div className="vilora-analytics-grid">
        <div className="vilora-analytics-card">
          <span>📦</span>
          <h3>{products.length}</h3>
          <p>Total Products</p>
        </div>

        <div className="vilora-analytics-card">
          <span>🧾</span>
          <h3>{orders.length}</h3>
          <p>Total Orders</p>
        </div>

        <div className="vilora-analytics-card">
          <span>💰</span>
          <h3>₹{totalRevenue}</h3>
          <p>Total Revenue</p>
        </div>

        <div className="vilora-analytics-card">
          <span>📈</span>
          <h3>₹{averageOrderValue}</h3>
          <p>Average Order Value</p>
        </div>

        <div className="vilora-analytics-card">
          <span>🛒</span>
          <h3>{cart.length}</h3>
          <p>Cart Items</p>
        </div>

        <div className="vilora-analytics-card">
          <span>❤️</span>
          <h3>{wishlist.length}</h3>
          <p>Wishlist Items</p>
        </div>

        <div className="vilora-analytics-card">
          <span>🏷️</span>
          <h3>{topCategory}</h3>
          <p>Top Category</p>
        </div>

        <div className="vilora-analytics-card">
          <span>⭐</span>
          <h3>
            {topRatedProduct
              ? topRatedProduct.title
              : "N/A"}
          </h3>
          <p>Top Rated Product</p>
        </div>

        <div className="vilora-analytics-card">
          <span>🗣️</span>
          <h3>{reviews.length}</h3>
          <p>Total Reviews</p>
        </div>
      </div>
    </section>
  );
}

export default AdminAnalytics;