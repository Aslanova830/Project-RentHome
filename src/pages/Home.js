import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../data/properties';

function Home({ isLoggedIn, onLogout }) {
  return (
    <div className="main-container">
      <Navbar isLoggedIn={isLoggedIn} onLogout={onLogout} />
      
      <main>
        <div className="hero-section">
          <div className="hero-background-image"></div>
          <div className="hero-content">
            <div className="hero-badge">Your Dream Home Awaits</div>
            <h1>Find Your Perfect Rental Home</h1>
            <p>Discover premium rental properties with verified listings, transparent pricing, and seamless booking experience.</p>
            <div className="hero-buttons">
              <button className="btn-primary">
                <span className="btn-icon">🔍</span>
                Browse Properties
              </button>
              <button className="btn-secondary">
                Learn More
                <span className="btn-arrow">→</span>
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-value">500+</div>
                <div className="stat-label">Properties</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">10k+</div>
                <div className="stat-label">Happy Tenants</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">98%</div>
                <div className="stat-label">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>

        <div className="properties-section">
          <div className="section-header">
            <h3>Available Properties</h3>
            <p>Browse our curated selection of rental homes</p>
          </div>
          <div className="properties-grid">
            {properties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Home;

