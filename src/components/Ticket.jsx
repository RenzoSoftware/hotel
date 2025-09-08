import React from 'react';
import './Ticket.css';

const Ticket = ({ reservation, onBack }) => {
  const formatDateForDisplay = (dateString) => {
    if (!dateString) return '';
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="ticket-container">
      <div className="ticket">
        <div className="ticket-header">
          <h2>🎫 Comprobante de Reserva</h2>
          <div className="hotel-logo">🏨 Hotel Luxury</div>
        </div>

        <div className="ticket-body">
          <div className="ticket-section">
            <h3>Información de la Reserva</h3>
            <div className="ticket-details">
              <div className="detail-row">
                <span className="label">Código de Reserva:</span>
                <span className="value">{reservation.transactionId}</span>
              </div>
              <div className="detail-row">
                <span className="label">Habitación:</span>
                <span className="value">{reservation.room}</span>
              </div>
              <div className="detail-row">
                <span className="label">Check-in:</span>
                <span className="value">{formatDateForDisplay(reservation.checkIn)}</span>
              </div>
              <div className="detail-row">
                <span className="label">Check-out:</span>
                <span className="value">{formatDateForDisplay(reservation.checkOut)}</span>
              </div>
              <div className="detail-row">
                <span className="label">Huéspedes:</span>
                <span className="value">{reservation.guests}</span>
              </div>
              <div className="detail-row">
                <span className="label">Noches:</span>
                <span className="value">{reservation.nights}</span>
              </div>
            </div>
          </div>

          <div className="ticket-section">
            <h3>Información de Pago</h3>
            <div className="ticket-details">
              <div className="detail-row">
                <span className="label">Método de Pago:</span>
                <span className="value">
                  {reservation.paymentMethod === 'card' && '💳 Tarjeta'}
                  {reservation.paymentMethod === 'yape' && '📱 Yape'}
                  {reservation.paymentMethod === 'cash' && '💵 Efectivo'}
                </span>
              </div>
              <div className="detail-row">
                <span className="label">Estado:</span>
                <span className="value status-confirmed">✅ Confirmado</span>
              </div>
              <div className="detail-row">
                <span className="label">Total Pagado:</span>
                <span className="value price">${reservation.totalPrice}</span>
              </div>
              <div className="detail-row">
                <span className="label">Fecha de Transacción:</span>
                <span className="value">{new Date().toLocaleDateString('es-ES')}</span>
              </div>
            </div>
          </div>

          <div className="ticket-section">
            <h3>Instrucciones</h3>
            <div className="instructions">
              <p>📋 Presenta este comprobante en recepción al llegar al hotel.</p>
              <p>⏰ Check-in disponible a partir de las 3:00 PM</p>
              <p>🚗 Estacionamiento gratuito incluido</p>
              {reservation.paymentMethod === 'cash' && (
                <p>💵 Recuerda que el pago se realizará en efectivo al llegar</p>
              )}
            </div>
          </div>
        </div>

        <div className="ticket-footer">
          <div className="contact-info">
            <p>📞 +51 1 234-5678</p>
            <p>📧 info@hotelluxury.com</p>
            <p>📍 Av. Principal 123, Lima, Perú</p>
          </div>
          <div className="thank-you">
          <p>¡Gracias por elegirnos! 🌟</p>
        </div>
        
        <button className="back-button" onClick={onBack}>
          🏠 Volver al Inicio
        </button>
        </div>

        <div className="ticket-barcode">
          <div className="barcode">
            {/* Representación simple de código de barras */}
            <div className="barcode-lines">
              {Array.from({ length: 20 }, (_, i) => (
                <div 
                  key={i} 
                  className="barcode-line" 
                  style={{ height: `${10 + Math.random() * 30}px` }}
                />
              ))}
            </div>
            <div className="barcode-number">{reservation.transactionId}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ticket;