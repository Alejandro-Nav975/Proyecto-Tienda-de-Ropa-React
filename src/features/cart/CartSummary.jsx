import useCart from "./useCart";

export default function CartSummary() {
  const { cart, removeFromCart, clearCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return <h2>El carrito está vacío</h2>;
  }

  return (
    <div>
      <h2>Carrito</h2>

      {cart.map((product) => (
        <div key={product.id} style={{ marginBottom: "1rem" }}>
          <strong>{product.title}</strong> – {product.price} €
          {product.qty ? <span> × {product.qty}</span> : null}
          <button
            style={{ marginLeft: "1rem" }}
            onClick={() => removeFromCart(product.id)}
          >
            Quitar 1
          </button>
        </div>
      ))}

      <p><strong>Total:</strong> {totalPrice.toFixed(2)} €</p>

      <button onClick={clearCart}>Vaciar carrito</button>
    </div>
  );
}


