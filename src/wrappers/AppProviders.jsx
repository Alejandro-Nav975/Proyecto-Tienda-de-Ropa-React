import { Provider } from "react-redux";
import { store } from "../store/store";

import AuthProvider from "../features/AuthProvider";
import CartProvider from "../features/CartProvider";

export default function AppProviders({ children }) {
  return (
    <Provider store={store}>
      <AuthProvider>
        <CartProvider>
          {children}
        </CartProvider>
      </AuthProvider>
    </Provider>
  );
}


