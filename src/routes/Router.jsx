
import { createBrowserRouter } from "react-router-dom";

import App from "../App";

import ProductSection from "../Components/ProductSelection/ProductSection";
import ProductDetails from "../pages/ProductDetails";
import CartSummary from "../features/cart/CartSummary";
import LoginPage from "../pages/Login";
import AddProduct from "../pages/AddProduct";
import EditProduct from "../pages/EditProduct";

import ProtectedRoute from "./ProtectedRouteWrapper";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <ProductSection />
      },

      {
        path: "products/:id",
        element: <ProductDetails />
      },

      {
        path: "cart",
        element: <CartSummary />
      },

      {
        path: "tienda",
        element: (
          <ProtectedRoute>
            <ProductSection />
          </ProtectedRoute>
        )
      },

      {
        path: "login",
        element: <LoginPage />
      },

      {
  path: "add-product",
  element: (
    <ProtectedRoute role="admin">
      <AddProduct />
    </ProtectedRoute>
  )
},
{
  path: "edit-product/:id",
  element: (
    <ProtectedRoute role="admin">
      <EditProduct />
    </ProtectedRoute>
  )
}
    ]
  }
]);

export default router;
