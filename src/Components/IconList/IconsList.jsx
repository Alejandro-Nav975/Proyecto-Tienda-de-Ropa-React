import "./IconList.css";
import UserIcon from "../IconList/Icons/usuario.png";
import LikeIcon from "../IconList/Icons/precioso.png";
import CartIcon from "../IconList/Icons/carrito-de-compras.png";

import { Link } from "react-router-dom";
import useCart from "../../features/cart/useCart";

export default function IconsList() {
  const { totalItems } = useCart();
  const iconStyle = { width: "24px", height: "24px" };

  return (
    <ul className="user-icons">
      <li><img src={UserIcon} alt="Usuario" style={iconStyle} /></li>
      <li><img src={LikeIcon} alt="Favorito" style={iconStyle} /></li>

      <li>
        <Link to="/cart" className="cart-link" aria-label="Ir al carrito">
          <img src={CartIcon} alt="Carrito" style={iconStyle} />
          {totalItems > 0 ? (
            <span className="cart-badge" aria-label={`${totalItems} artículos en el carrito`}>
              {totalItems}
            </span>
          ) : null}
        </Link>
      </li>
    </ul>
  );
}


