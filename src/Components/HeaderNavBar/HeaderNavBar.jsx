import React from "react";
import "./HeaderNavBar.css";

function HeaderNavBar() {
  const menuOptions = ["Inicio", "Categorías", "Tienda", "Contacto"];

  return (
    <header className="header">
      <div className="logo">MiTienda</div>
      <nav className="nav-menu">
        <ul>
          {menuOptions.map((opt) => (
            <li key={opt}>{opt}</li>
          ))}
        </ul>
      </nav>
      <div className="search-container">
        <input type="text" placeholder="Buscar productos" />
      </div>
    </header>
  );
}

export default HeaderNavBar;


