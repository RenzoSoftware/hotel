import React from 'react';
import './ServicesView.css';

const ServicesView = ({ roomData, onBack, onHome, onShowContact }) => {
  // Servicios específicos por tipo de habitación organizados por categorías
  const getServicesForRoom = (roomName) => {
    const servicesMap = {
      'Habitación Estándar': {
        'Servicios Básicos': [
          {
            name: 'Servicio de Habitaciones 24/7',
            description: 'Comida y bebidas disponibles las 24 horas',
            icon: '🍽️',
            price: 'Incluido'
          },
          {
            name: 'Limpieza Diaria',
            description: 'Servicio de limpieza y cambio de toallas',
            icon: '🧹',
            price: 'Incluido'
          },
          {
            name: 'Wi-Fi Premium',
            description: 'Internet de alta velocidad',
            icon: '📶',
            price: 'Incluido'
          }
        ],
        'Servicios Adicionales': [
          {
            name: 'Desayuno Continental',
            description: 'Desayuno buffet en el restaurante',
            icon: '🥐',
            price: '$25/día'
          }
        ]
      },
      'Habitación Deluxe': {
        'Servicios Premium': [
          {
            name: 'Servicio de Habitaciones Premium',
            description: 'Menú gourmet disponible 24/7',
            icon: '🍽️',
            price: 'Incluido'
          },
          {
            name: 'Servicio de Conserjería',
            description: 'Asistencia personalizada para reservas y tours',
            icon: '🛎️',
            price: 'Incluido'
          },
          {
            name: 'Minibar Premium',
            description: 'Selección de bebidas y snacks premium',
            icon: '🍾',
            price: 'Incluido'
          }
        ],
        'Bienestar y Relajación': [
          {
            name: 'Spa y Wellness',
            description: 'Acceso a spa, sauna y gimnasio',
            icon: '💆',
            price: 'Incluido'
          }
        ],
        'Servicios Adicionales': [
          {
            name: 'Servicio de Lavandería Express',
            description: 'Lavado y planchado en 4 horas',
            icon: '👔',
            price: '$15/prenda'
          }
        ]
      },
      'Suite Presidencial': {
        'Servicios Personales VIP': [
          {
            name: 'Mayordomo Personal',
            description: 'Servicio de mayordomo dedicado 24/7',
            icon: '🤵',
            price: 'Incluido'
          },
          {
            name: 'Chef Privado',
            description: 'Chef personal para comidas gourmet',
            icon: '👨‍🍳',
            price: 'Incluido'
          }
        ],
        'Transporte y Movilidad': [
          {
            name: 'Transporte VIP',
            description: 'Limousina y chofer privado',
            icon: '🚗',
            price: 'Incluido'
          }
        ],
        'Bienestar Exclusivo': [
          {
            name: 'Spa Privado',
            description: 'Tratamientos de spa en la suite',
            icon: '🧖‍♀️',
            price: 'Incluido'
          }
        ],
        'Servicios Premium': [
          {
            name: 'Servicio de Lavandería VIP',
            description: 'Lavado, planchado y entrega en 2 horas',
            icon: '👗',
            price: 'Incluido'
          },
          {
            name: 'Acceso Exclusivo',
            description: 'Acceso a áreas VIP y eventos privados',
            icon: '🎭',
            price: 'Incluido'
          }
        ]
      },
      'Penthouse Imperial': {
        'Staff Personal Exclusivo': [
          {
            name: 'Equipo de Staff Dedicado',
            description: 'Equipo completo de 5 personas a su servicio',
            icon: '👥',
            price: 'Incluido'
          },
          {
            name: 'Chef Michelin',
            description: 'Chef con estrella Michelin disponible 24/7',
            icon: '⭐',
            price: 'Incluido'
          }
        ],
        'Transporte de Lujo': [
          {
            name: 'Helicóptero Privado',
            description: 'Transporte en helicóptero con piloto',
            icon: '🚁',
            price: 'Incluido'
          }
        ],
        'Bienestar Imperial': [
          {
            name: 'Spa Imperial',
            description: 'Spa privado con terapeutas especializados',
            icon: '👑',
            price: 'Incluido'
          }
        ],
        'Seguridad y Eventos': [
          {
            name: 'Servicio de Seguridad',
            description: 'Equipo de seguridad personal 24/7',
            icon: '🛡️',
            price: 'Incluido'
          },
          {
            name: 'Eventos Privados',
            description: 'Organización de eventos exclusivos',
            icon: '🎪',
            price: 'Incluido'
          }
        ],
        'Servicios de Lujo': [
          {
            name: 'Servicio de Lavandería Imperial',
            description: 'Cuidado premium de prendas de lujo',
            icon: '💎',
            price: 'Incluido'
          }
        ]
      }
    };

    return servicesMap[roomName] || {};
  };

  const servicesCategories = roomData ? getServicesForRoom(roomData.name) : {};

  const handleReservation = (serviceName) => {
    if (serviceName === 'Paquete Completo') {
      // Si se reservan todos los servicios, mostrar la vista de contacto
      onShowContact();
    } else {
      alert(`Servicio "${serviceName}" agregado a su reserva de ${roomData?.name}`);
    }
  };

  if (!roomData) {
    return (
      <div className="services-view">
        <div className="services-container">
          <h2>Error: No se encontró información de la habitación</h2>
          <button className="back-button" onClick={onHome}>
            Volver al Inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="services-view">
      <div className="services-container">
        <div className="services-header">
          <button className="back-button" onClick={onBack}>
            ← Volver a Habitaciones
          </button>
          <h1>Servicios para {roomData.name}</h1>
          <p className="services-subtitle">
            Descubre todos los servicios exclusivos incluidos con tu estadía
          </p>
        </div>

        <div className="room-info-card">
          <h3>{roomData.name}</h3>
          <p className="room-price">{roomData.price}</p>
          <p className="room-description">{roomData.description}</p>
        </div>

        <div className="services-categories">
          {Object.entries(servicesCategories).map(([categoryName, services]) => (
            <div key={categoryName} className="service-category">
              <h2 className="category-title">{categoryName}</h2>
              <div className="services-grid">
                {services.map((service, index) => (
                  <div key={index} className="service-card">
                    <div className="service-icon">{service.icon}</div>
                    <div className="service-content">
                      <h3 className="service-name">{service.name}</h3>
                      <p className="service-description">{service.description}</p>
                      <div className="service-footer">
                        <span className="service-price">{service.price}</span>
                        <button 
                          className="add-service-button"
                          onClick={() => handleReservation(service.name)}
                        >
                          Agregar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="services-actions">
          <button className="reserve-button" onClick={() => handleReservation('Paquete Completo')}>
            Reservar con Todos los Servicios
          </button>
          <button className="home-button" onClick={onHome}>
            Volver al Inicio
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServicesView;