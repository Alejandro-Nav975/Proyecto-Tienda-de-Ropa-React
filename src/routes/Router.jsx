import { createBrowserRouter } from "react-router-dom";

import App from "../App";


import ProductSection from "../Components/ProductSelection/ProductSection";

import CartSummary from "../features/CartSummary";
import LoginWidget from "../features/Login";

import ProtectedRoute from "./ProtectedRouteWrapper";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,

    children: [
      {
        index: true,
        element: <ProductSection />,
      },
      {
        path: "cart",
        element: <CartSummary />,
      },
       {
         path: "tienda",
         element: (
           <ProtectedRoute>
           <ProductSection />
        </ProtectedRoute>
       ),
       },
    ],
  },

  {
    path: "/login",
    element: <LoginWidget />,
  },
]);

export default router;




