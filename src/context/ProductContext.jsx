import {
  createContext,
  useState,
  useEffect,
} from "react";

import toast from "react-hot-toast";

import productsData from "../data/products";

export const ProductContext =
  createContext();

function ProductProvider({
  children,
}) {
  const [products, setProducts] =
    useState(() => {
      const savedProducts =
        localStorage.getItem(
          "products"
        );

      return savedProducts
        ? JSON.parse(
            savedProducts
          )
        : productsData;
    });

  const [cart, setCart] =
    useState(() => {
      const savedCart =
        localStorage.getItem(
          "cart"
        );

      return savedCart
        ? JSON.parse(savedCart)
        : [];
    });

  const [wishlist, setWishlist] =
    useState(() => {
      const savedWishlist =
        localStorage.getItem(
          "wishlist"
        );

      return savedWishlist
        ? JSON.parse(
            savedWishlist
          )
        : [];
    });

  useEffect(() => {
    localStorage.setItem(
      "products",
      JSON.stringify(products)
    );
  }, [products]);

  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    );
  }, [wishlist]);

  // ----------------
  // PRODUCT FUNCTIONS
  // ----------------

  const addProduct = (
    product
  ) => {
    setProducts([
      ...products,
      product,
    ]);

    toast.success(
      "Product Added"
    );
  };

  const updateProduct = (
    id,
    updatedProduct
  ) => {
    setProducts(
      products.map(
        (product) =>
          product.id === id
            ? updatedProduct
            : product
      )
    );

    toast.success(
      "Product Updated"
    );
  };

  const deleteProduct = (
    id
  ) => {
    setProducts(
      products.filter(
        (product) =>
          product.id !== id
      )
    );

    toast.success(
      "Product Deleted"
    );
  };

  // ----------------
  // CART FUNCTIONS
  // ----------------

  const addToCart = (
    product
  ) => {
    const exists = cart.find(
      (item) =>
        item.id === product.id
    );

    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity +
                  1,
              }
            : item
        )
      );

      toast.success(
        "Quantity Increased"
      );

      return;
    }

    setCart([
      ...cart,
      {
        ...product,
        quantity: 1,
      },
    ]);

    toast.success(
      "Added To Cart"
    );
  };

  const increaseQuantity = (
    id
  ) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (
    id
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity:
                  item.quantity -
                  1,
              }
            : item
        )
        .filter(
          (item) =>
            item.quantity > 0
        )
    );
  };

  const removeFromCart = (
    id
  ) => {
    setCart(
      cart.filter(
        (item) =>
          item.id !== id
      )
    );

    toast.success(
      "Removed From Cart"
    );
  };

  const clearCart = () => {
    setCart([]);

    toast.success(
      "Order Placed Successfully"
    );
  };

  // ----------------
  // WISHLIST FUNCTIONS
  // ----------------

  const addToWishlist = (
    product
  ) => {
    const exists =
      wishlist.find(
        (item) =>
          item.id === product.id
      );

    if (exists) {
      toast.error(
        "Already In Wishlist"
      );

      return;
    }

    setWishlist([
      ...wishlist,
      product,
    ]);

    toast.success(
      "Added To Wishlist"
    );
  };

  const removeFromWishlist = (
    id
  ) => {
    setWishlist(
      wishlist.filter(
        (item) =>
          item.id !== id
      )
    );

    toast.success(
      "Removed From Wishlist"
    );
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,

        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,

        wishlist,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export default ProductProvider;