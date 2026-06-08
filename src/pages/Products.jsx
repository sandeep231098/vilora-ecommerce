import {
  useContext,
  useState,
} from "react";

import { ProductContext } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";

import "../styles/Products.css";

function Products() {
  const { products } = useContext(ProductContext);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const categories = [
    "All",
    ...new Set(
      products.map((product) => product.category)
    ),
  ];

  const filteredProducts = products
    .filter((product) => {
      const searchMatch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const categoryMatch =
        category === "All" ||
        product.category === category;

      return searchMatch && categoryMatch;
    })
    .sort((a, b) => {
      if (sort === "low-high") {
        return a.price - b.price;
      }

      if (sort === "high-low") {
        return b.price - a.price;
      }

      if (sort === "a-z") {
        return a.title.localeCompare(b.title);
      }

      if (sort === "z-a") {
        return b.title.localeCompare(a.title);
      }

      return 0;
    });

  return (
    <>
      <div className="products-header">
        <h1>Explore Products</h1>

        <p>
          Total Products: {products.length}
        </p>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Search Products..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          {categories.map((cat) => (
            <option
              key={cat}
              value={cat}
            >
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) =>
            setSort(e.target.value)
          }
        >
          <option value="default">
            Sort By
          </option>

          <option value="low-high">
            Price: Low to High
          </option>

          <option value="high-low">
            Price: High to Low
          </option>

          <option value="a-z">
            Name: A to Z
          </option>

          <option value="z-a">
            Name: Z to A
          </option>
        </select>
      </div>

      <div className="products-container">
        {filteredProducts.length === 0 ? (
          <h2 className="no-products">
            No products found
          </h2>
        ) : (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))
        )}
      </div>
    </>
  );
}

export default Products;