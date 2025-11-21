import useCart from "../../features/useCart";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />

      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <p className="price">{product.price} €</p>

      <button onClick={() => addToCart(product)}>
        Añadir al carrito
      </button>
    </div>
  );
}



