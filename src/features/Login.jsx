import { useState } from "react";
import useAuth from "./useAuth";

export default function LoginWidget() {
  const { user, login, logout } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (user) {
    return (
      <>
        <p>Has iniciado sesión como <strong>{user.name}</strong></p>
        <button onClick={logout}>Logout</button>
      </>
    );
  }

  return (
    <>
      <input
        type="text"
        placeholder="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={() => login(name, email)}>
        Login
      </button>
    </>
  );
}

