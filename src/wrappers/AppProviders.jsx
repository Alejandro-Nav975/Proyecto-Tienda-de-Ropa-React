import CartProvider from "../features/CartProvider";
import AuthProvider from "../features/AuthProvider";
import ProductsProvider from "../features/ProductProvider";

export default function AppProviders({ children }) {
  return (
    <AuthProvider>
      <CartProvider>
        <ProductsProvider>
          {children}
        </ProductsProvider>
      </CartProvider>
    </AuthProvider>
  );
}

