import { ThemeProvider } from "../contexts/ThemeContext";
import AuthProvider from "../features/AuthProvider";
import CartProvider from "../features/CartProvider";

export default function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          {children}
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
