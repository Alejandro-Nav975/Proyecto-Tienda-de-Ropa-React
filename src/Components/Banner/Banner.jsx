import { useAuth } from "../../features/auth/useAuth";
import "./Banner.css";

export default function Banner() {
  const { user } = useAuth();

  return (
    <div className="banner">
      <p>
        Bienvenido{user ? `, ${user.name}` : ""}
      </p>
    </div>
  );
}
