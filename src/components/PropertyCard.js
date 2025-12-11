import React from 'react';
import { useNavigate } from 'react-router-dom';

function PropertyCard({ property }) {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    navigate(`/property/${property.id}`);
  };

  return (
    <div className="property-card">
      <div className="property-image">
        <img 
          src={property.image} 
          alt={property.title}
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.parentElement.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100%; font-size: 3em;">🏠</div>';
          }}
        />
      </div>
      <div className="property-info">
        <div className="property-type">{property.type}</div>
        <h3 className="property-title">{property.title}</h3>
        <div className="property-location">📍 {property.location}</div>
        <div className="property-details">
          <span>🛏️ {property.bedrooms} Bed</span>
          <span>🚿 {property.bathrooms} Bath</span>
          <span>📐 {property.area} sqft</span>
        </div>
        <div className="property-price">
          ${property.price}<span>/month</span>
        </div>
        <button className="learn-more-btn" onClick={handleLearnMore}>
          Learn More
        </button>
      </div>
    </div>
  );
}

export default PropertyCard;
