import "../styles/Navbar.css";

import {
  Link,
  NavLink,
} from "react-router-dom";

import {
  useContext,
  useState,
} from "react";

import { ProductContext } from "../context/ProductContext";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

import LocationSelector from "./LocationSelector";

function Navbar() {
  const { cart, wishlist } =
    useContext(ProductContext);

  const {
    darkMode,
    setDarkMode,
  } = useContext(ThemeContext);

  const {
    user,
    logout,
  } = useContext(AuthContext);

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [accountOpen, setAccountOpen] =
    useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
  };

  return (
    <nav className="navbar">
      <Link
        to="/"
        className="logo"
        onClick={closeMenu}
      >
        <img
          src="/vilora-logo.png"
          alt="Vilora Logo"
          className="navbar-logo-img"
        />

        <span className="logo-text">
          VILORA
        </span>
      </Link>

      <div className="vilora-search-box">
        <span>🔍</span>

        <input
          type="text"
          placeholder="Search products..."
        />
      </div>

      <button
        className="menu-btn"
        onClick={() =>
          setMenuOpen(!menuOpen)
        }
      >
        {menuOpen ? "✖" : "☰"}
      </button>

      <div
        className={
          menuOpen
            ? "nav-links active"
            : "nav-links"
        }
      >
        <NavLink
          to="/"
          onClick={closeMenu}
        >
          Home
        </NavLink>

        <NavLink
          to="/products"
          onClick={closeMenu}
        >
          Products
        </NavLink>

        <NavLink
          to="/minutes"
          onClick={closeMenu}
        >
          ⚡ Minutes
        </NavLink>

        <NavLink
          to="/travel"
          onClick={closeMenu}
        >
          ✈️ Travel
        </NavLink>

        <NavLink
          to="/orders"
          onClick={closeMenu}
        >
          Orders
        </NavLink>

        {user && (
          <NavLink
            to="/admin"
            onClick={closeMenu}
          >
            Admin
          </NavLink>
        )}

        <LocationSelector />

        <NavLink
          to="/wishlist"
          className="badge-link"
          onClick={closeMenu}
        >
          Wishlist

          <span className="badge">
            {wishlist.length}
          </span>
        </NavLink>

        <NavLink
          to="/cart"
          className="badge-link"
          onClick={closeMenu}
        >
          Cart

          <span className="badge">
            {cart.length}
          </span>
        </NavLink>

        {user ? (
          <div className="account-menu">
            <button
              className="account-btn"
              onClick={() =>
                setAccountOpen(
                  !accountOpen
                )
              }
            >
              <span className="account-avatar">
                👤
              </span>

              <span>
                Account
              </span>

              <span className="account-arrow">
                {accountOpen ? "▲" : "▼"}
              </span>
            </button>

            {accountOpen && (
              <div className="account-dropdown">
                <div className="account-user">
                  <strong>
                    {user.name}
                  </strong>

                  <small>
                    Logged in user
                  </small>
                </div>

                <Link
                  to="/orders"
                  onClick={closeMenu}
                >
                  📦 My Orders
                </Link>

                <Link
                  to="/wishlist"
                  onClick={closeMenu}
                >
                  ❤️ Wishlist
                </Link>

                <Link
                  to="/cart"
                  onClick={closeMenu}
                >
                  🛒 Cart
                </Link>

                <button
                  onClick={handleLogout}
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            to="/login"
            onClick={closeMenu}
          >
            <button className="auth-btn">
              Login
            </button>
          </Link>
        )}

        <button
          className="theme-btn"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;