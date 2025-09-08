import React, { useState, useEffect } from 'react';
import PaymentModal from './PaymentModal';
import './BookingModal.css';

const BookingModal = ({ room, isOpen, onClose, onConfirm, onPaymentSuccess }) => {
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [nights, setNights] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [reservationData, setReservationData] = useState(null);

  useEffect(() => {
    const setCalendarLocale = () => {
      if (typeof window !== 'undefined') {
        const inputs = document.querySelectorAll('input[type="date"]');
        inputs.forEach(input => {
          input.setAttribute('lang', 'es');
          input.setAttribute('data-date-format', 'DD/MM/YYYY');
        });
      }
    };
    setCalendarLocale();
  }, []);

  if (!isOpen) return null;

  const calculatePrice = () => {
    if (checkInDate && checkOutDate) {
      const checkIn = new Date(checkInDate);
      const checkOut = new Date(checkOutDate);
      const timeDiff = checkOut.getTime() - checkIn.getTime();
      const nightsCount = Math.ceil(timeDiff / (1000 * 3600 * 24));
      
      if (nightsCount > 0) {
        setNights(nightsCount);
        const pricePerNight = parseInt(room.price.replace('$', ''));
        const basePrice = pricePerNight * nightsCount;
        
        // Cargo adicional por huésped extra (20% por huésped adicional)
        const extraGuestsCharge = guests > 2 ? (guests - 2) * (basePrice * 0.2) : 0;
        
        setTotalPrice(basePrice + extraGuestsCharge);
      }
    }
  };

  const handleCheckInChange = (e) => {
    setCheckInDate(e.target.value);
    calculatePrice();
  };

  const handleCheckOutChange = (e) => {
    setCheckOutDate(e.target.value);
    calculatePrice();
  };

  const handleGuestsChange = (e) => {
    setGuests(parseInt(e.target.value));
    calculatePrice();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (checkInDate && checkOutDate && guests > 0) {
      const reservation = {
        room: room.name,
        checkIn: checkInDate,
        checkOut: checkOutDate,
        guests,
        nights,
        totalPrice
      };
      setReservationData(reservation);
      setShowPaymentModal(true);
    }
  };

  const handlePaymentSuccess = (paymentResult) => {
    setShowPaymentModal(false);
    onConfirm(paymentResult);
    onPaymentSuccess(paymentResult);
  };

  const handlePaymentClose = () => {
    setShowPaymentModal(false);
  };

  const today = new Date().toISOString().split('T')[0];
  
  // Función para formatear fecha en español (DD/MM/YYYY)
  const formatDateForDisplay = (dateString) => {
    if (!dateString) return '';
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  };



  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <h2>Reservar {room.name}</h2>
          <p className="room-price-modal">{room.price}/noche</p>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <label htmlFor="checkIn">Fecha de Check-in</label>
            <input
              type="date"
              id="checkIn"
              value={checkInDate}
              onChange={handleCheckInChange}
              min={today}
              required
              title="Seleccione la fecha de check-in"
              lang="es"
              className="date-input"
              data-date-format="DD/MM/YYYY"
            />
          </div>

          <div className="form-group">
            <label htmlFor="checkOut">Fecha de Check-out</label>
            <input
              type="date"
              id="checkOut"
              value={checkOutDate}
              onChange={handleCheckOutChange}
              min={checkInDate || today}
              required
              title="Seleccione la fecha de check-out"
              lang="es"
              className="date-input"
              data-date-format="DD/MM/YYYY"
            />
          </div>

          <div className="form-group">
            <label htmlFor="guests">Huéspedes</label>
            <select
              id="guests"
              value={guests}
              onChange={handleGuestsChange}
              required
            >
              {[1, 2, 3, 4, 5, 6].map(num => (
                <option key={num} value={num}>
                  {num} {num === 1 ? 'huésped' : 'huéspedes'}
                </option>
              ))}
            </select>
          </div>

          {nights > 0 && (
            <div className="price-summary">
              <h3>Resumen de Precio</h3>
              <div className="price-details">
                <p>Check-in: {formatDateForDisplay(checkInDate)}</p>
                <p>Check-out: {formatDateForDisplay(checkOutDate)}</p>
                <p>{room.price} × {nights} noches</p>
                {guests > 2 && (
                  <p>Cargo por {guests - 2} huésped(es) extra: +${Math.round((parseInt(room.price.replace('$', '')) * nights * 0.2) * (guests - 2))}</p>
                )}
                <p className="total-price">Total: ${totalPrice}</p>
              </div>
            </div>
          )}

          <button type="submit" className="confirm-button">
            Confirmar Reserva
          </button>
        </form>

        <div className="room-features-modal">
          <h3>Características incluidas:</h3>
          <ul>
            {room.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>
      </div>

      {showPaymentModal && (
        <PaymentModal
          reservationData={reservationData}
          isOpen={showPaymentModal}
          onClose={handlePaymentClose}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
};

export default BookingModal;