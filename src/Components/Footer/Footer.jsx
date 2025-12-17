import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import { useAuth } from "../../features/auth/useAuth";
import Logout from "../../features/Logout";

const Footer = () => {
  const { user } = useAuth();

  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-section">
          <h3>Contacto</h3>
          <p>Email: <a href="mailto:info@mitienda.com">info@mitienda.com</a></p>
          <p>Teléfono: <a href="tel:+34123456789">+34 123 456 789</a></p>
        </div>

        <div className="footer-section">
          <h3>Redes Sociales</h3>
          <ul className="social-links">
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Twitter</a></li>
            <li><a href="#">Instagram</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Dirección</h3>
          <p>Calle Principal, 123</p>
          <p>Ciudad, País</p>
        </div>

        <div className="footer-section login-section">
          <h3>Acceso</h3>

          {!user && (
            <p>
              <Link to="/login">Iniciar sesión</Link>
            </p>
          )}

          {user && (
            <>
              <p>
                Ya has iniciado sesión como <strong>{user.name}</strong>
              </p>
              <Logout />
            </>
          )}
        </div>

      </div>

      <div className="footer-bottom">
        <small>© 2025 MiTienda. Todos los derechos reservados.</small>
      </div>
    </footer>
  );
};

export default Footer;



