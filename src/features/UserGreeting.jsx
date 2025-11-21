import React from "react";
import useAuth from "../features/useAuth";

export default function UserGreeting() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="user-greeting">
      <span>Hola, {user.name}</span>
      <button onClick={logout}>Cerrar sesión</button>
    </div>
  );
}

