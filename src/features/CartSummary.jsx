import useCart from "./useCart";

export default function CartSummary() {
  const { items } = useCart();

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-summary">
      <h2>Mi cesta</h2>

      {items.length === 0 && <p>No hay productos en la cesta.</p>}

      {items.map((item) => (
        <div key={item.id} className="cart-row">
          <p>{item.title}</p>
          <p>Cantidad: {item.quantity}</p>
          <p>Precio: {(item.price * item.quantity).toFixed(2)} €</p>
        </div>
      ))}

      <h3>Total: {total.toFixed(2)} €</h3>
    </div>
  );
}
