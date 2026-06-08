import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import App from "./App";
import "./styles/global.css";

import ProductProvider from "./context/ProductContext";
import ThemeProvider from "./context/ThemeContext";
import AuthProvider from "./context/AuthContext";
import LocationProvider from "./context/LocationContext";
import OrderProvider from "./context/OrderContext";
import ReviewProvider from "./context/ReviewContext";
import CouponProvider from "./context/CouponContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <LocationProvider>
            <OrderProvider>
              <ReviewProvider>
                <CouponProvider>
                  <ProductProvider>
                    <Toaster
                      position="top-right"
                      reverseOrder={false}
                    />

                    <App />
                  </ProductProvider>
                </CouponProvider>
              </ReviewProvider>
            </OrderProvider>
          </LocationProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);