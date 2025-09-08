import React, { useState } from 'react';
import './Gallery.css';

const Gallery = ({ onBack }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=90',
      title: 'Fachada Hotel Boutique',
      description: 'Elegante arquitectura que refleja el lujo y la sofisticación'
    },
    {
      url: 'https://i.imgur.com/VmXShs6.png',
      title: 'Suite Presidencial',
      description: 'Nuestra suite más exclusiva con todas las comodidades de lujo y vistas panorámicas.'
    },
    {
      url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=90',
      title: 'Restaurante Fine Dining',
      description: 'Experiencia gastronómica de alta gama con ambiente sofisticado'
    },
    {
      url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=90',
      title: 'Habitación de Lujo',
      description: 'Confort excepcional con cama king size y amenidades premium'
    },
    {
      url: 'https://i.imgur.com/yzJ7wK5.png',
      title: 'Spa & Wellness Center',
      description: 'Relájate en nuestro spa de clase mundial, que ofrece una variedad de tratamientos y un ambiente sereno.'
    }
  ];

  const openModal = (index) => {
    setSelectedImageIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const handleBackClick = () => {
    if (onBack) {
      onBack();
    }
  };

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <button className="back-button" onClick={handleBackClick}>
          ← Volver al Inicio
        </button>
        <h1 className="gallery-title">Galería Renzo Legacy</h1>
        <p className="gallery-subtitle">Descubre la elegancia y el lujo de nuestro hotel boutique</p>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <div 
            key={index} 
            className="gallery-item"
            onClick={() => openModal(index)}
          >
            <img 
              src={image.url} 
              alt={image.title}
              className="gallery-image"
            />
            <div className="gallery-overlay">
              <h3 className="image-title">{image.title}</h3>
              <p className="image-description">{image.description}</p>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <button className="modal-nav prev" onClick={prevImage}>‹</button>
            <img 
              src={galleryImages[selectedImageIndex].url} 
              alt={galleryImages[selectedImageIndex].title}
              className="modal-image"
            />
            <button className="modal-nav next" onClick={nextImage}>›</button>
            <div className="modal-info">
              <h3>{galleryImages[selectedImageIndex].title}</h3>
              <p>{galleryImages[selectedImageIndex].description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;