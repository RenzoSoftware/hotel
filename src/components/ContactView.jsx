import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaWhatsapp } from 'react-icons/fa';
import './ContactView.css';

const ContactView = ({ onBack }) => {
  const navigateToForm = () => {
    if (typeof onBack === 'function') {
      onBack('contact-form');
    }
  };
  return (
    <div className="contact-view">
      <div className="contact-container">
        <div className="contact-header">
          <button className="back-button" onClick={onBack}>
            ← Volver a Servicios
          </button>
          <h1>Contacto</h1>
          <p className="contact-subtitle">
            Estamos aquí para ayudarte con tu reserva y cualquier consulta
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-icon">
                <FaPhone />
              </div>
              <h3>Teléfono</h3>
              <p>+1 234 567 890</p>
              <span className="contact-availability">Disponible 24/7</span>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <FaWhatsapp />
              </div>
              <h3>WhatsApp</h3>
              <p>+1 234 567 890</p>
              <span className="contact-availability">Respuesta inmediata</span>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <h3>Email</h3>
              <p>info@renzolegacy.com</p>
              <span className="contact-availability">Respuesta en 24h</span>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>
              <h3>Dirección</h3>
              <p>Av. Principal 123, Ciudad</p>
              <span className="contact-availability">Visítanos</span>
            </div>
          </div>

          <div className="contact-form-section">
            <h2>Envíanos un mensaje</h2>
            <p>Utiliza nuestro formulario de contacto para enviarnos tu consulta</p>
            <button 
              className="contact-form-button"
              onClick={navigateToForm}
            >
              Ir al Formulario
            </button>
          </div>
        </div>

        <div className="business-hours">
          <h2>Horario de Atención</h2>
          <div className="hours-grid">
            <div className="hour-item">
              <FaClock />
              <span>Recepción</span>
              <span>24/7</span>
            </div>
            <div className="hour-item">
              <FaClock />
              <span>Restaurante</span>
              <span>7:00 AM - 11:00 PM</span>
            </div>
            <div className="hour-item">
              <FaClock />
              <span>Spa & Wellness</span>
              <span>9:00 AM - 9:00 PM</span>
            </div>
            <div className="hour-item">
              <FaClock />
              <span>Concierge</span>
              <span>6:00 AM - 10:00 PM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactView;