import React from 'react';
import { FaSwimmingPool, FaWifi, FaUtensils, FaSpa, FaParking, FaConciergeBell } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    { icon: <FaSwimmingPool size={40} />, title: 'Piscina', description: 'Piscina climatizada con zona de descanso' },
    { icon: <FaWifi size={40} />, title: 'Wi-Fi', description: 'Internet de alta velocidad en todas las áreas' },
    { icon: <FaUtensils size={40} />, title: 'Restaurante', description: 'Cocina gourmet con menú internacional' },
    { icon: <FaSpa size={40} />, title: 'Spa', description: 'Tratamientos de relajación y belleza' },
    { icon: <FaParking size={40} />, title: 'Estacionamiento', description: 'Área de estacionamiento privado y seguro' },
    { icon: <FaConciergeBell size={40} />, title: 'Concierge', description: 'Servicio personalizado las 24 horas' }
  ];

  return (
    <section className="services-section" id="servicios">
      <div className="section-header">
        <h2>Nuestros Servicios</h2>
        <p>Disfruta de nuestras exclusivas amenidades</p>
      </div>
      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;