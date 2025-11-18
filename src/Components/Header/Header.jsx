import IconsList from "../IconList/IconsList";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header__brand">MiTienda</div>

      <nav className="header__nav">
        <a href="/">Inicio</a>
        <a href="/categorias">Categorías</a>
        <a href="/tienda">Tienda</a>
        <a href="/contacto">Contacto</a>
      </nav>

      <div className="header__right">
        <input
          className="header__search"
          type="text"
          placeholder="Buscar productos"
        />
        <IconsList />
      </div>
    </header>
  );
}

