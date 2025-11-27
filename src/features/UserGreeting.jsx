import React from "react";
import useAuth from "../features/useAuth";


export default function UserGreeting() {
  const { user, logout } = useAuth();

  return (
    <div className="header__user">
      <span>Hola, {user?.name}</span>
      <button onClick={logout} className="header__logout">
        Cerrar sesión
      </button>
    </div>
  );
}

