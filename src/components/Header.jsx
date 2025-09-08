import React from 'react';
import './Header.css';

const Header = ({ onNavigateHome, onShowGallery, onShowContact }) => {
  const handleLogoClick = () => {
    if (onNavigateHome) {
      onNavigateHome();
    }
  };

  const handleNavClick = (e, section) => {
    e.preventDefault();
    
    switch(section) {
      case 'inicio':
        if (onNavigateHome) onNavigateHome();
        break;
      case 'galeria':
        if (onShowGallery) onShowGallery();
        break;
      case 'contacto':
        if (onShowContact) onShowContact();
        break;
      default:
        break;
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          <h1>Renzo Legacy</h1>
        </div>
        <nav className="nav-menu">
          <ul>
            <li><a href="#" onClick={(e) => handleNavClick(e, 'inicio')}>Inicio</a></li>
            <li><a href="#" onClick={(e) => handleNavClick(e, 'galeria')}>Galería</a></li>
            <li><a href="#" onClick={(e) => handleNavClick(e, 'contacto')}>Contacto</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;