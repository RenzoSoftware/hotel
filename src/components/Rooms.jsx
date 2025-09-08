import React from 'react';
import './Rooms.css';

const Rooms = () => {
  const handleReservation = (roomName) => {
    alert(`¡Gracias por tu interés en ${roomName}! En breve te contactaremos para completar tu reserva.`);
  };

  const roomTypes = [
    {
      id: 1,
      name: 'Habitación Estándar',
      description: 'Amplia habitación con todas las comodidades básicas para una estancia confortable.',
      price: '$120/noche',
      features: ['📶 Wi-Fi gratis', '📺 TV pantalla plana', '❄️ Aire acondicionado', '🔒 Caja fuerte', '🧴 Artículos de baño']
    },
    {
      id: 2,
      name: 'Habitación Deluxe',
      description: 'Espaciosa habitación con amenities premium y vista privilegiada.',
      price: '$200/noche',
      features: ['📶 Wi-Fi premium', '📺 TV 4K 55"', '❄️ Aire acondicionado', '🍷 Minibar', '🛁 Jacuzzi', '🌅 Vista privilegiada']
    },
    {
      id: 3,
      name: 'Suite Presidencial',
      description: 'La máxima expresión de lujo y confort en nuestro hotel.',
      price: '$350/noche',
      features: ['📶 Wi-Fi ultra rápido', '📺 TV 4K 65"', '❄️ Climatización inteligente', '🍾 Minibar premium', '🛋️ Sala de estar', '🌇 Vista panorámica', '👔 Servicio de conserjería', '🧖‍♀️ Amenidades de lujo']
    }
  ];

  return (
    <section className="rooms-section" id="habitaciones">
      <div className="section-header">
        <h2>Nuestras Habitaciones</h2>
        <p>Descubre nuestro exclusivo alojamiento</p>
      </div>
      <div className="rooms-container">
        {roomTypes.map(room => (
          <div className="room-card" key={room.id}>
            <h3>{room.name}</h3>
            <p className="room-description">{room.description}</p>
            <ul className="room-features">
              {room.features.map((feature, index) => (
                <li key={index} className="feature-item">{feature}</li>
              ))}
            </ul>
            <p className="room-price">{room.price}</p>
            <button className="book-button" onClick={() => handleReservation(room.name)}>Reservar</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Rooms;