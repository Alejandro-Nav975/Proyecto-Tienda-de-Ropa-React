import "./IconList.css";
import UserIcon from "../IconList/Icons/usuario.png";
import LikeIcon from "../IconList/Icons/precioso.png";
import CartIcon from "../IconList/Icons/carrito-de-compras.png";

export default function IconsList() {
  const iconStyle = { filter: "invert(100%)", width: "24px", height: "24px" };
  return (
    <ul className="user-icons">
      <li><img src={UserIcon} alt="Usuario" style={iconStyle} /></li>
      <li><img src={LikeIcon} alt="Favorito" style={iconStyle} /></li>
      <li><img src={CartIcon} alt="Carrito" style={iconStyle} /></li>
    </ul>
  );
}

