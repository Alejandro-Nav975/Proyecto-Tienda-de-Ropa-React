import useCart from "./useCart";
import { Link } from "react-router-dom";

export default function CartIcon() {
  const { totalItems } = useCart();

  return (
    <Link to="/cart" className="cart-icon">
      <span>🛒</span>
      <span className="badge">{totalItems}</span>
    </Link>
  );
}


