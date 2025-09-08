import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Contacto</h3>
          <ul>
            <li><FaPhone /> +1 234 567 890</li>
            <li><FaEnvelope /> info@hotelluxe.com</li>
            <li><FaMapMarkerAlt /> Av. Principal 123, Ciudad</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Horario</h3>
          <ul>
            <li>Recepción: 24/7</li>
            <li>Restaurante: 7am - 11pm</li>
            <li>Spa: 9am - 9pm</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Síguenos</h3>
          <div className="social-links">
            <a href="https://www.youtube.com/@LaZonadelGamer_736" target="_blank" rel="noopener noreferrer" className="social-link">
              <i className="fab fa-youtube"></i> YouTube
            </a>
            <a href="https://www.instagram.com/renzo_villodas/" target="_blank" rel="noopener noreferrer" className="social-link">
              <i className="fab fa-instagram"></i> Instagram
            </a>
            <a href="https://www.facebook.com/renzo.vds.9/" target="_blank" rel="noopener noreferrer" className="social-link">
              <i className="fab fa-facebook"></i> Facebook
            </a>
          </div>
        </div>
      </div>
      
      <div className="copyright">
        <p>© 2023 Renzo Legacy. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;