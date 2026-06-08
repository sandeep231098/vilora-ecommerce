import { createContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

export const OrderContext = createContext();

function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    const savedOrders =
      localStorage.getItem("viloraOrders");

    return savedOrders
      ? JSON.parse(savedOrders)
      : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "viloraOrders",
      JSON.stringify(orders)
    );
  }, [orders]);

  const placeOrder = (
    orderData
  ) => {
    const newOrder = {
      id: Date.now(),
      date:
        new Date().toLocaleDateString(),
      status: "Processing",
      ...orderData,
    };

    setOrders((prev) => [
      newOrder,
      ...prev,
    ]);

    toast.success(
      "Order Saved"
    );
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        placeOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export default OrderProvider;