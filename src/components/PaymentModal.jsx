import React, { useState } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import './PaymentModal.css';
import ReservationPDF from './ReservationPDF';

const PaymentModal = ({ reservationData, isOpen, onClose, onPaymentSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });

  if (!isOpen) return null;

  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    setCardData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePayment = () => {
    // Simular procesamiento de pago
    setTimeout(() => {
      const transactionData = {
        ...reservationData,
        paymentMethod,
        paymentStatus: 'completed',
        transactionId: 'TRX-' + Math.random().toString(36).substr(2, 9).toUpperCase()
      };
      
      // Notificar éxito de pago al componente padre
      onPaymentSuccess(transactionData);
      
      // Cerrar el modal de pago
      onClose();
    }, 2000);
  };

  const renderPaymentForm = () => {
    switch (paymentMethod) {
      case 'card':
        return (
          <div className="card-form">
            <div className="form-group">
              <label>Número de Tarjeta</label>
              <input
                type="text"
                name="number"
                value={cardData.number}
                onChange={handleCardInputChange}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
                className="card-input"
                inputMode="numeric"
                pattern="[0-9\s]{13,19}"
              />
            </div>
            <div className="form-group">
              <label>Nombre del Titular</label>
              <input
                type="text"
                name="name"
                value={cardData.name}
                onChange={handleCardInputChange}
                placeholder="Nombre como aparece en la tarjeta"
                className="card-input"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Vencimiento</label>
                <input
                  type="text"
                  name="expiry"
                  value={cardData.expiry}
                  onChange={handleCardInputChange}
                  placeholder="MM/AA"
                  maxLength="5"
                  className="card-input"
                  inputMode="numeric"
                />
              </div>
              <div className="form-group">
                <label>CVV</label>
                <input
                  type="text"
                  name="cvv"
                  value={cardData.cvv}
                  onChange={handleCardInputChange}
                  placeholder="CVV"
                  maxLength="3"
                  className="card-input"
                  inputMode="numeric"
                />
              </div>
            </div>
          </div>
        );
      
      case 'yape':
        return (
          <div className="yape-payment">
            <div className="qr-code">
              <div className="qr-placeholder">
                <span>QR Code</span>
                <div className="qr-image">
                  {/* Espacio para código QR real */}
                  <div className="qr-text">YAPE: +51 987654321</div>
                </div>
              </div>
            </div>
            <div className="yape-instructions">
              <h4>Instrucciones para pagar con Yape:</h4>
              <ol>
                <li>Abre la app de Yape en tu celular</li>
                <li>Selecciona "Escanear código QR"</li>
                <li>Apunta la cámara hacia el código QR</li>
                <li>Confirma el monto de ${reservationData.totalPrice}</li>
                <li>¡Listo! Tu pago será procesado</li>
              </ol>
            </div>
          </div>
        );
      
      case 'cash':
        return (
          <div className="cash-payment">
            <div className="cash-icon">💵</div>
            <h4>Pago en Efectivo</h4>
            <p>
              Podrás realizar el pago directamente en el hotel al momento de tu llegada. 
              Presenta este código de reserva en recepción.
            </p>
            <div className="reservation-code">
              Código: RES-{Math.random().toString(36).substr(2, 8).toUpperCase()}
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="payment-modal-overlay" onClick={onClose}>
      <div className="payment-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="payment-modal-header">
          <h2>Selecciona tu método de pago</h2>
          <p className="reservation-total">Total a pagar: ${reservationData.totalPrice}</p>
        </div>

        <div className="payment-methods">
          <div className="method-tabs">
            <button 
              className={paymentMethod === 'card' ? 'active' : ''}
              onClick={() => setPaymentMethod('card')}
            >
              💳 Tarjeta
            </button>
            <button 
              className={paymentMethod === 'yape' ? 'active' : ''}
              onClick={() => setPaymentMethod('yape')}
            >
              📱 Yape
            </button>
            <button 
              className={paymentMethod === 'cash' ? 'active' : ''}
              onClick={() => setPaymentMethod('cash')}
            >
              💵 Efectivo
            </button>
          </div>

          <div className="payment-form-container">
            {renderPaymentForm()}
          </div>
        </div>

        <button 
          className="pay-button" 
          onClick={handlePayment}
          disabled={paymentMethod === 'card' && (!cardData.number || !cardData.name || !cardData.expiry || !cardData.cvv)}
        >
          {paymentMethod === 'cash' ? 'Confirmar Reserva' : 'Pagar Ahora'}
        </button>

        <div className="reservation-summary">
          <h4>Resumen de Reserva</h4>
          <div className="summary-details">
            <p><strong>Habitación:</strong> {reservationData.room}</p>
            <p><strong>Check-in:</strong> {reservationData.checkIn}</p>
            <p><strong>Check-out:</strong> {reservationData.checkOut}</p>
            <p><strong>Huéspedes:</strong> {reservationData.guests}</p>
            <p><strong>Noches:</strong> {reservationData.nights}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;