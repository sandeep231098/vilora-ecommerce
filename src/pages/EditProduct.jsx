import {
  useContext,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import { ProductContext } from "../context/ProductContext";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    products,
    updateProduct,
  } = useContext(ProductContext);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <h1 style={{ textAlign: "center" }}>
        Product Not Found
      </h1>
    );
  }

  const [title, setTitle] =
    useState(product.title);

  const [price, setPrice] =
    useState(product.price);

  const [category, setCategory] =
    useState(product.category);

  const [image, setImage] =
    useState(product.image);

  const handleSubmit = (e) => {
    e.preventDefault();

    updateProduct(Number(id), {
      id: Number(id),
      title,
      price: Number(price),
      category,
      image,
    });

    navigate("/products");
  };

  return (
    <div className="admin-container">
      <h1>Edit Product</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <input
          type="number"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
        />

        <input
          type="text"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        />

        <input
          type="text"
          value={image}
          onChange={(e) =>
            setImage(e.target.value)
          }
        />

        <button type="submit">
          Update Product
        </button>
      </form>
    </div>
  );
}

export default EditProduct;