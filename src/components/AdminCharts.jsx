import { useContext } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

import { ProductContext } from "../context/ProductContext";
import { OrderContext } from "../context/OrderContext";

import "../styles/AdminCharts.css";

function AdminCharts() {
  const { products } = useContext(ProductContext);
  const { orders } = useContext(OrderContext);

  const categoryData = Object.values(
    products.reduce((acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = {
          category: product.category,
          products: 0,
        };
      }

      acc[product.category].products += 1;

      return acc;
    }, {})
  );

  const revenueData = orders.map((order, index) => ({
    order: `Order ${index + 1}`,
    revenue: Number(order.finalAmount || order.totalPrice || 0),
  }));

  const paymentData = Object.values(
    orders.reduce((acc, order) => {
      const method = order.paymentMethod || "Unknown";

      if (!acc[method]) {
        acc[method] = {
          name: method,
          value: 0,
        };
      }

      acc[method].value += 1;

      return acc;
    }, {})
  );

  return (
    <section className="vilora-admin-charts">
      <div className="vilora-charts-header">
        <h2>Sales Charts 📈</h2>

        <p>
          Visual insights for revenue, product categories and payment methods.
        </p>
      </div>

      <div className="vilora-charts-grid">
        <div className="vilora-chart-card">
          <h3>Revenue By Orders</h3>

          {revenueData.length === 0 ? (
            <p className="vilora-chart-empty">
              No order revenue data yet.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="order" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563eb"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="vilora-chart-card">
          <h3>Products By Category</h3>

          {categoryData.length === 0 ? (
            <p className="vilora-chart-empty">
              No category data available.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={categoryData}>
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="products" fill="#38bdf8" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="vilora-chart-card">
          <h3>Payment Methods</h3>

          {paymentData.length === 0 ? (
            <p className="vilora-chart-empty">
              No payment data yet.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={paymentData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {paymentData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={
                        index % 2 === 0
                          ? "#2563eb"
                          : "#38bdf8"
                      }
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </section>
  );
}

export default AdminCharts;