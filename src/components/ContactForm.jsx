import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Lógica para enviar el formulario
    console.log('Formulario enviado:', formData);
  };

  return (
    <div className="contact-form-container">
      <h2 className="contact-title">Formulario de Contacto</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-group">
          <label htmlFor="name">Nombre</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Correo electrónico</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="subject">Asunto (opcional)</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="message">Mensaje</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            className="form-textarea"
          />
        </div>
        
        <button type="submit" className="submit-button">
          Enviar
        </button>
      </form>
      
      <div className="contact-info">
        <h3 className="info-title">Información de Contacto</h3>
        <div className="info-item">
          <span className="info-label">Teléfono:</span>
          <span className="info-value">+51 123 456 789</span>
        </div>
        <div className="info-item">
          <span className="info-label">Email:</span>
          <span className="info-value">contacto@hotel.com</span>
        </div>
        <div className="info-item">
          <span className="info-label">Dirección:</span>
          <span className="info-value">Av. Principal 123, Lima, Perú</span>
        </div>
        <a 
          href="https://maps.google.com/?q=Av.+Principal+123,Lima,Peru" 
          target="_blank" 
          rel="noopener noreferrer"
          className="map-link"
        >
          Ver en Google Maps
        </a>
      </div>
    </div>
  );
};

export default ContactForm;