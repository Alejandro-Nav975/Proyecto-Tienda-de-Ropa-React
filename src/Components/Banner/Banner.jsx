import useAuth from "../../features/useAuth";
import "./Banner.css";

export default function Banner() {
  const { user } = useAuth();

  return (
    <div className="banner">
      {user ? (
        <p>¡{user.name}, aprovéchate de tu 20% de descuento!</p>
      ) : (
        <p>Crea una cuenta para disfrutar de nuestros descuentos.</p>
      )}
    </div>
  );
}

