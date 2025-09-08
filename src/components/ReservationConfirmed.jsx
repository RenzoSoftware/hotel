import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PDFDownloadLink } from '@react-pdf/renderer';
import './ReservationConfirmed.css';
import ReservationPDF from './ReservationPDF';

const ReservationConfirmed = ({ reservationData }) => {
  const navigate = useNavigate();
  
  if (!reservationData) {
    navigate('/');
    return null;
  }
  
  const { transactionId, room, checkIn, checkOut, guests, totalPrice } = reservationData;

  return (
    <div className="reservation-confirmed-container">
      <div className="reservation-confirmed-card">
        <div className="confirmation-icon">✓</div>
        <h1>¡Reserva Confirmada!</h1>
        
        <p className="thank-you-message">
          Gracias por tu reserva. Hemos enviado los detalles a tu correo electrónico.
        </p>
        
        <div className="reservation-details">
          <h2>Detalles de tu reserva</h2>
          <p><strong>Código de confirmación:</strong> {transactionId}</p>
          <p><strong>Habitación:</strong> {room}</p>
          <p><strong>Check-in:</strong> {checkIn}</p>
          <p><strong>Check-out:</strong> {checkOut}</p>
          <p><strong>Huéspedes:</strong> {guests}</p>
          <p><strong>Total pagado:</strong> ${totalPrice}</p>
        </div>
        
        <div className="action-buttons">
          <PDFDownloadLink 
            document={<ReservationPDF reservation={reservationData} />} 
            fileName={`reserva_${transactionId}.pdf`}
          >
            {({ loading }) => (
              <button className="download-button">
                {loading ? 'Generando comprobante...' : 'Descargar Comprobante'}
              </button>
            )}
          </PDFDownloadLink>
          
          <button 
            className="home-button" 
            onClick={() => {
              navigate('/');
              window.location.reload(); // Forzar recarga para reiniciar el estado
            }}
          >
            Volver al Inicio
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReservationConfirmed;