import React, { useState } from 'react';
import BookingModal from './BookingModal';
import './RoomsView.css';

const RoomsView = ({ onBack, onReservationConfirm, onPaymentSuccess }) => {
  const roomsData = [
    {
      id: 1,
      name: 'Habitación Estándar',
      description: 'Amplia habitación con todas las comodidades básicas para una estancia confortable. Perfecta para viajeros de negocios o parejas que buscan una experiencia cómoda y acogedora.',
      price: '$120',
      priceUnit: '/noche',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      features: [
        'Wi-Fi gratis de alta velocidad',
        'TV pantalla plana 42"',
        'Aire acondicionado',
        'Minibar',
        'Caja fuerte',
        'Servicio de habitaciones 24h'
      ],
      amenities: [
        'Baño privado con ducha',
        'Secador de cabello',
        'Artículos de tocador premium',
        'Escritorio de trabajo',
        'Sillón cómodo',
        'Balcón con vista a la ciudad'
      ],
      size: '25 m²',
      capacity: '2 personas',
      bed: 'Cama Queen'
    },
    {
      id: 2,
      name: 'Habitación Deluxe',
      description: 'Espaciosa habitación con amenities premium y vista privilegiada. Diseñada para huéspedes que buscan una experiencia superior con detalles de lujo y confort excepcional.',
      price: '$200',
      priceUnit: '/noche',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      features: [
        'Wi-Fi gratis premium',
        'TV Smart 55" con Netflix',
        'Aire acondicionado dual',
        'Minibar premium',
        'Jacuzzi privado',
        'Servicio de conserjería'
      ],
      amenities: [
        'Baño de mármol con bañera',
        'Productos de spa de lujo',
        'Albornoz y pantuflas',
        'Área de estar separada',
        'Mesa de comedor',
        'Terraza privada con vista al mar'
      ],
      size: '40 m²',
      capacity: '2-3 personas',
      bed: 'Cama King'
    },
    {
      id: 3,
      name: 'Suite Presidencial',
      description: 'La máxima expresión de lujo y confort en nuestro hotel. Una experiencia única con servicios exclusivos, espacios amplios y las mejores vistas de la ciudad.',
      price: '$350',
      priceUnit: '/noche',
      image: 'https://i.imgur.com/VmXShs6.png',
      features: [
        'Wi-Fi gratis ultra rápido',
        'TV Smart 65" con sistema de entretenimiento',
        'Sistema de climatización inteligente',
        'Bar privado completamente equipado',
        'Spa privado con sauna',
        'Mayordomo personal 24h'
      ],
      amenities: [
        'Baño principal con jacuzzi y ducha de lluvia',
        'Productos de cosmética de lujo',
        'Vestidor amplio',
        'Sala de estar con chimenea',
        'Comedor para 6 personas',
        'Terraza panorámica de 360°'
      ],
      size: '80 m²',
      capacity: '4-6 personas',
      bed: 'Cama King + Sofá cama'
    },
    {
      id: 4,
      name: 'Penthouse Imperial',
      description: 'La suite más exclusiva y lujosa del hotel. Un penthouse de dos pisos con amenidades de clase mundial, diseño arquitectónico único y servicios ultra premium que redefinen el concepto de hospitalidad de lujo.',
      price: '$750',
      priceUnit: '/noche',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      features: [
        'Wi-Fi dedicado de fibra óptica',
        'Sistema de entretenimiento 4K con proyector',
        'Domótica completa con control por voz',
        'Bodega de vinos climatizada',
        'Gimnasio privado completamente equipado',
        'Chef personal disponible 24/7',
        'Helipuerto privado en la azotea'
      ],
      amenities: [
        'Baño de mármol italiano con hidromasaje',
        'Productos de spa de marcas exclusivas',
        'Walk-in closet de diseñador',
        'Biblioteca privada con chimenea',
        'Sala de juntas ejecutiva',
        'Cocina gourmet completamente equipada',
        'Piscina infinita privada en la terraza',
        'Jardín zen con cascada artificial'
      ],
      size: '150 m²',
      capacity: '6-8 personas',
      bed: '2 Camas King + Sala de estar convertible'
    }
  ];

  const [selectedRoom, setSelectedRoom] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleReservation = (roomData) => {
    setSelectedRoom(roomData);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRoom(null);
  };

  const handleBookingConfirm = (bookingData) => {
    console.log('Reserva confirmada:', bookingData);
    
    // Simular datos de transacción después de pago exitoso
    const transactionData = {
      ...bookingData,
      transactionId: 'TRX-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      paymentStatus: 'completed',
      paymentDate: new Date().toISOString()
    };
    
    // Llamar a la función de éxito de pago
    onPaymentSuccess(transactionData);
    handleCloseModal();
  };

  return (
    <div className="rooms-view">
      <div className="rooms-view-header">
        <button className="back-button" onClick={onBack}>
          ← Volver al Inicio
        </button>
        <div className="header-content">
          <h1>Nuestras Habitaciones</h1>
          <p>Descubre el lujo y confort que tenemos preparado para ti</p>
        </div>
      </div>

      <div className="rooms-grid">
        {roomsData.map(room => (
          <div className="room-detail-card" key={room.id}>
            <div className="room-image">
              <img src={room.image} alt={room.name} />
              <div className="room-badge">
                <span className="room-size">{room.size}</span>
              </div>
            </div>
            
            <div className="room-content">
              <div className="room-header">
                <h2>{room.name}</h2>
                <div className="room-price">
                  <span className="price">{room.price}</span>
                  <span className="price-unit">{room.priceUnit}</span>
                </div>
              </div>
              
              <div className="room-info">
                <div className="room-specs">
                  <span className="spec">👥 {room.capacity}</span>
                  <span className="spec">🛏️ {room.bed}</span>
                </div>
                <p className="room-description">{room.description}</p>
              </div>
              
              <div className="room-details">
                <div className="features-section">
                  <h3>Características</h3>
                  <ul className="features-list">
                    {room.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="amenities-section">
                  <h3>Amenidades</h3>
                  <ul className="amenities-list">
                    {room.amenities.map((amenity, index) => (
                      <li key={index}>{amenity}</li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <button 
                    className="reserve-button"
                    onClick={() => handleReservation(room)}
                  >
                    Reservar Ahora
                  </button>
            </div>
          </div>
        ))}
      </div>

      <BookingModal
          room={selectedRoom}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onConfirm={onReservationConfirm}
          onPaymentSuccess={onPaymentSuccess}
        />
    </div>
  );
};

export default RoomsView;