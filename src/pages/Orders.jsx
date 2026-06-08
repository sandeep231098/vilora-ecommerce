import { useContext } from "react";
import { Link } from "react-router-dom";

import { OrderContext } from "../context/OrderContext";
import OrderCard from "../components/OrderCard";

import "../styles/Orders.css";

function Orders() {
  const { orders } = useContext(OrderContext);

  if (orders.length === 0) {
    return (
      <div className="vilora-orders-empty">
        <h1>📦 No Orders Yet</h1>

        <p>
          Your order history will appear here after checkout.
        </p>

        <Link to="/products">
          <button>
            Start Shopping
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="vilora-orders-page">
      <h1>My Orders 📦</h1>

      <div className="vilora-orders-grid">
        {orders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
          />
        ))}
      </div>
    </div>
  );
}

export default Orders;