import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Footer from './components/Footer';
import RoomsView from './components/RoomsView';
import ContactView from './components/ContactView';
import ContactForm from './components/ContactForm';
import Gallery from './components/Gallery';
import Ticket from './components/Ticket';
import ReservationConfirmed from './components/ReservationConfirmed';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [reservationData, setReservationData] = useState(null);

  const showRoomsView = () => {
    setCurrentView('rooms');
  };

  const showHomeView = () => {
    setCurrentView('home');
  };

  const showContactView = () => {
    setCurrentView('contact');
  };

  const showServicesFromContact = () => {
    setCurrentView('services');
  };

  const showGalleryView = () => {
    setCurrentView('gallery');
  };

  const handleReservationConfirm = (reservation) => {
    setReservationData(reservation);
    setCurrentView('ticket');
  };

  const handlePaymentSuccess = (transactionData) => {
    setReservationData(transactionData);
    setCurrentView('reservation-confirmed');
  };

  const handleBackFromTicket = () => {
    setReservationData(null);
    setCurrentView('home');
  };

  return (
    <div className="app">
      <Header 
        onNavigateHome={showHomeView}
        onShowGallery={showGalleryView}
        onShowContact={showContactView}
      />
      <main>
        {currentView === 'home' ? (
          <>
            <Hero onShowRooms={showRoomsView} />
          </>
        ) : currentView === 'rooms' ? (
          <RoomsView 
            onBack={showHomeView} 
            onReservationConfirm={handleReservationConfirm}
            onPaymentSuccess={handlePaymentSuccess}
          />
        ) : currentView === 'gallery' ? (
          <Gallery onBack={showHomeView} />
        ) : currentView === 'ticket' ? (
          <Ticket reservation={reservationData} onBack={handleBackFromTicket} />
        ) : currentView === 'reservation-confirmed' ? (
          <ReservationConfirmed reservationData={reservationData} />
        ) : currentView === 'contact-form' ? (
          <ContactForm onBack={showHomeView} />
        ) : (
          <ContactView onBack={showHomeView} />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App
