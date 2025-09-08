import React from 'react';
import './Hero.css';

const Hero = ({ onShowRooms }) => {
  const handleReserveClick = () => {
    if (onShowRooms) {
      onShowRooms();
    } else {
      // Fallback para scroll si no hay función de navegación
      const roomsSection = document.getElementById('habitaciones');
      if (roomsSection) {
        roomsSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  };

  return (
    <section className="hero">
      <div 
        className="hero-background"
        style={{
          backgroundImage: `url('https://i.imgur.com/rGNgtKx.png')`
        }}
      />
      
      <div className="hero-content fade-in-up">
        <div className="hotel-category">Hotel Boutique de Lujo</div>
        <h1>Renzo Legacy</h1>
        <p>Experimenta el lujo y la comodidad en el corazón de la ciudad</p>
        
        <button className="cta-button" onClick={handleReserveClick}>Reservar Ahora</button>
      </div>
    </section>
  );
};

export default Hero;