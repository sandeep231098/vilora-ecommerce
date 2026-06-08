import {
  useState,
  useContext,
} from "react";

import { Link } from "react-router-dom";

import { ProductContext } from "../context/ProductContext";
import { AuthContext } from "../context/AuthContext";

import AdminAnalytics from "../components/AdminAnalytics";
import AdminCharts from "../components/AdminCharts";

import "../styles/Admin.css";

function Admin() {
  const {
    products,
    cart,
    wishlist,
    addProduct,
    deleteProduct,
  } = useContext(ProductContext);

  const { user } =
    useContext(AuthContext);

  const [title, setTitle] =
    useState("");

  const [price, setPrice] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [image, setImage] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      title,
      price: Number(price),
      category,
      image,
      rating: 4.5,
      reviews: 0,
    };

    addProduct(newProduct);

    setTitle("");
    setPrice("");
    setCategory("");
    setImage("");
  };

  return (
    <div className="admin-container">
      <h1>
        Admin Dashboard 📊
      </h1>

      <AdminAnalytics />

      <AdminCharts />

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h2>
            {products.length}
          </h2>
          <p>Total Products</p>
        </div>

        <div className="dashboard-card">
          <h2>
            {cart.length}
          </h2>
          <p>Cart Items</p>
        </div>

        <div className="dashboard-card">
          <h2>
            {wishlist.length}
          </h2>
          <p>Wishlist Items</p>
        </div>

        <div className="dashboard-card">
          <h2>
            {user?.name || "Admin"}
          </h2>
          <p>Logged User</p>
        </div>
      </div>

      <div className="admin-form">
        <h2>
          Add New Product
        </h2>

        <form
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Product Name"
            value={title}
            onChange={(e) =>
              setTitle(
                e.target.value
              )
            }
            required
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) =>
              setPrice(
                e.target.value
              )
            }
            required
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) =>
              setCategory(
                e.target.value
              )
            }
            required
          />

          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) =>
              setImage(
                e.target.value
              )
            }
            required
          />

          <button type="submit">
            Add Product
          </button>
        </form>
      </div>

      <div className="products-table">
        <h2>
          Product Management
        </h2>

        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map(
              (product) => (
                <tr
                  key={product.id}
                >
                  <td>
                    <img
                      src={
                        product.image
                      }
                      alt={
                        product.title
                      }
                    />
                  </td>

                  <td>
                    {
                      product.title
                    }
                  </td>

                  <td>
                    ₹
                    {
                      product.price
                    }
                  </td>

                  <td>
                    {
                      product.category
                    }
                  </td>

                  <td>
                    ⭐{" "}
                    {product.rating ||
                      4.5}
                  </td>

                  <td>
                    <Link
                      to={`/edit/${product.id}`}
                    >
                      <button className="edit-btn">
                        Edit
                      </button>
                    </Link>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteProduct(
                          product.id
                        )
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Admin;