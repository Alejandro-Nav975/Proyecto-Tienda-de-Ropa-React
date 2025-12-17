import IconsList from "../IconList/IconsList";
import { Link } from "react-router-dom";
import { useAuth } from "../../features/auth/useAuth";
import UserGreeting from "../../features/UserGreeting";
import ThemeSwitcher from "../../features/ThemeSwitcher";

import "./Header.css";

export default function Header() {
  const { user } = useAuth();

  return (
    <header className="header">
      <div className="header__brand">MiTienda</div>

      <nav className="header__nav">
        <Link to="/">Inicio</Link>
        <Link to="/categorias">Categorías</Link>
        <Link to="/tienda">Tienda</Link>
        <Link to="/contacto">Contacto</Link>

        {user ? (
          <div className="header__user">
            <UserGreeting />
          </div>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>

      <div className="header__right">
        <input
          className="header__search"
          type="text"
          placeholder="Buscar productos"
        />
        <IconsList />
        <ThemeSwitcher />
      </div>
    </header>
  );
}

