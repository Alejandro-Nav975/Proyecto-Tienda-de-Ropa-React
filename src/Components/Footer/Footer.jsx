import React from "react";
import "./Footer.css";
import LoginWidget from "../../features/Login";

const Footer = () => {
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
            <li><a href="#" aria-label="Facebook">Facebook</a></li>
            <li><a href="#" aria-label="Twitter">Twitter</a></li>
            <li><a href="#" aria-label="Instagram">Instagram</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Dirección</h3>
          <p>Calle Principal, 123</p>
          <p>Ciudad, País</p>
        </div>
        
        <div className="footer-section login-section">
          <h3>Acceso</h3>
          <LoginWidget />
        </div>

      </div>

      <div className="footer-bottom">
        <small>© 2025 MiTienda. Todos los derechos reservados.</small>
      </div>
    </footer>
  );
};

export default Footer;


