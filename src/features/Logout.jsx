import { useNavigate } from "react-router-dom";
import { useAuth } from "../features/auth/useAuth";

export default function Logout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <button onClick={handleLogout}>
      Cerrar sesión
    </button>
  );
}


