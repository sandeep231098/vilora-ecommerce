import { useContext } from "react";

import { OrderContext } from "../context/OrderContext";
import OrderTracking from "./OrderTracking";

import "../styles/OrderCard.css";

function OrderCard({ order }) {
  const { updateOrderStatus } =
    useContext(OrderContext);

  const statusOptions = [
    "Ordered",
    "Packed",
    "Shipped",
    "Out For Delivery",
    "Delivered",
  ];

  return (
    <div className="vilora-order-card">
      <div className="vilora-order-header">
        <div>
          <h3>Order #{order.id}</h3>
          <p>{order.date}</p>
        </div>

        <span className="vilora-order-status">
          {order.status}
        </span>
      </div>

      <OrderTracking status={order.status} />

      <div className="vilora-order-admin-control">
        <label>
          Update Status
        </label>

        <select
          value={order.status}
          onChange={(e) =>
            updateOrderStatus(
              order.id,
              e.target.value
            )
          }
        >
          {statusOptions.map((status) => (
            <option
              key={status}
              value={status}
            >
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="vilora-order-info">
        <p>
          <strong>Location:</strong>{" "}
          {order.location}
        </p>

        <p>
          <strong>Payment:</strong>{" "}
          {order.paymentMethod}
        </p>

        <p>
          <strong>Coupon:</strong>{" "}
          {order.coupon || "No Coupon"}
        </p>

        <p>
          <strong>Cart Total:</strong> ₹
          {order.totalPrice}
        </p>

        <p>
          <strong>Discount:</strong> - ₹
          {order.discountAmount || 0}
        </p>

        <p>
          <strong>Final Amount:</strong> ₹
          {order.finalAmount ||
            order.totalPrice}
        </p>
      </div>

      <div className="vilora-order-products">
        {order.items.map((item) => (
          <div
            key={item.id}
            className="vilora-order-product"
          >
            <img
              src={item.image}
              alt={item.title}
            />

            <div>
              <h4>{item.title}</h4>
              <p>
                Qty: {item.quantity} | ₹
                {item.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderCard;