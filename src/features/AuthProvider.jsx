import { useState, useEffect } from "react";
import { AuthContext } from "../contexts/AuthContext";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const login = (name, email) => {
    const role = email.includes("@admin") ? "admin" : "user";

    const u = { name, email, role };

    setUser(u);
    localStorage.setItem("user", JSON.stringify(u));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const isAuthenticated = !!user;
  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated,
        isAdmin,
        role: user?.role ?? "user",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

