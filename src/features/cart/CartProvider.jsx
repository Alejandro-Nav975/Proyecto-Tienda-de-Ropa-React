import { useMemo, useState } from "react";
import CartContext from "./CartContext";

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (!existing) return [...prev, { ...product, qty: 1 }];
      return prev.map((p) =>
        p.id === product.id ? { ...p, qty: (p.qty || 1) + 1 } : p
      );
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: (p.qty || 1) - 1 } : p))
        .filter((p) => (p.qty || 0) > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItems = useMemo(
    () => cart.reduce((sum, p) => sum + (p.qty || 1), 0),
    [cart]
  );

  const totalPrice = useMemo(
    () => cart.reduce((sum, p) => sum + Number(p.price || 0) * (p.qty || 1), 0),
    [cart]
  );

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}








