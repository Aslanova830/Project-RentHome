import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { properties } from '../data/properties';

function PropertyDetail({ isLoggedIn, onLogout }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = properties.find(p => p.id === parseInt(id));

  if (!property) {
    return (
      <div className="main-container">
        <Navbar isLoggedIn={isLoggedIn} onLogout={onLogout} />
        <main>
          <div className="property-detail-not-found">
            <h2>Property Not Found</h2>
            <button onClick={() => navigate('/')} className="back-btn">Back to Home</button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="main-container">
      <Navbar isLoggedIn={isLoggedIn} onLogout={onLogout} />
      
      <main>
        <div className="property-detail">
          <button onClick={() => navigate(-1)} className="back-btn">← Back</button>
          
          <div className="property-detail-hero">
            <div className="property-detail-image">
              <img src={property.image} alt={property.title} />
            </div>
          </div>

          <div className="property-detail-content">
            <div className="property-detail-header">
              <div className="property-type">{property.type}</div>
              <h1>{property.title}</h1>
              <div className="property-location">📍 {property.location}</div>
            </div>

            <div className="property-detail-price">
              <span className="price-amount">${property.price}</span>
              <span className="price-period">/month</span>
            </div>

            <div className="property-detail-specs">
              <div className="spec-item">
                <span className="spec-icon">🛏️</span>
                <div>
                  <div className="spec-label">Bedrooms</div>
                  <div className="spec-value">{property.bedrooms}</div>
                </div>
              </div>
              <div className="spec-item">
                <span className="spec-icon">🚿</span>
                <div>
                  <div className="spec-label">Bathrooms</div>
                  <div className="spec-value">{property.bathrooms}</div>
                </div>
              </div>
              <div className="spec-item">
                <span className="spec-icon">📐</span>
                <div>
                  <div className="spec-label">Area</div>
                  <div className="spec-value">{property.area} sqft</div>
                </div>
              </div>
            </div>

            <div className="property-detail-description">
              <h2>Description</h2>
              <p>{property.description}</p>
            </div>

            <div className="property-detail-amenities">
              <h2>Amenities</h2>
              <div className="amenities-list">
                {property.amenities.map((amenity, index) => (
                  <div key={index} className="amenity-item">
                    <span className="amenity-check">✓</span>
                    {amenity}
                  </div>
                ))}
              </div>
            </div>

            <div className="property-detail-actions">
              <button className="contact-btn">Contact Owner</button>
              <button className="favorite-btn">Add to Favorites</button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default PropertyDetail;

