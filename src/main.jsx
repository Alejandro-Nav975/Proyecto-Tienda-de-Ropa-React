import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";

import "./index.css";
import "./App.css";

import router from "./routes/Router";
import { store } from "./store/store";

import AuthProvider from "./features/auth/AuthProvider";
import CartProvider from "./features/cart/CartProvider";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <AuthProvider>
        <CartProvider>
          <RouterProvider router={router} />
        </CartProvider>
      </AuthProvider>
    </Provider>
  </React.StrictMode>
);
