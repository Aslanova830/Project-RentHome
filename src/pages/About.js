import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

function About({ isLoggedIn, onLogout }) {
  return (
    <div className="main-container">
      <Navbar isLoggedIn={isLoggedIn} onLogout={onLogout} />
      
      <main>
        <div className="about-page">
          <div className="about-hero">
            <div className="about-hero-icon">🏢</div>
            <h1>About RentHome</h1>
            <p className="about-subtitle">Your trusted partner in finding the perfect rental property</p>
          </div>

          <div className="about-content">
            <section className="about-section">
              <div className="section-icon">🎯</div>
              <h2>Our Mission</h2>
              <p>
                At RentHome, we believe that finding the perfect place to call home should be 
                simple, stress-free, and enjoyable. Our mission is to connect renters with 
                their ideal properties through an intuitive platform that makes the search 
                process effortless.
              </p>
            </section>

            <section className="about-section">
              <div className="section-icon">✨</div>
              <h2>What We Offer</h2>
              <div className="features-grid">
                <div className="feature-card">
                  <div className="feature-icon-wrapper">
                    <div className="feature-icon">🔍</div>
                  </div>
                  <h3>Easy Search</h3>
                  <p>Browse through hundreds of properties with our intuitive search and filter system.</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon-wrapper">
                    <div className="feature-icon">🏠</div>
                  </div>
                  <h3>Diverse Properties</h3>
                  <p>From cozy apartments to spacious family homes, we have something for everyone.</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon-wrapper">
                    <div className="feature-icon">💰</div>
                  </div>
                  <h3>Transparent Pricing</h3>
                  <p>Clear, upfront pricing with no hidden fees or surprises.</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon-wrapper">
                    <div className="feature-icon">📍</div>
                  </div>
                  <h3>Prime Locations</h3>
                  <p>Properties in the best neighborhoods across the city.</p>
                </div>
              </div>
            </section>

            <section className="about-section">
              <div className="section-icon">💎</div>
              <h2>Why Choose RentHome?</h2>
              <div className="benefits-grid">
                <div className="benefit-item">
                  <div className="benefit-icon">✓</div>
                  <div className="benefit-text">User-friendly interface designed for ease of use</div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">✓</div>
                  <div className="benefit-text">Comprehensive property details and photos</div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">✓</div>
                  <div className="benefit-text">Advanced filtering options to find exactly what you need</div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">✓</div>
                  <div className="benefit-text">Secure and reliable platform</div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">✓</div>
                  <div className="benefit-text">Dedicated customer support</div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">✓</div>
                  <div className="benefit-text">Real-time property updates</div>
                </div>
              </div>
            </section>

            <section className="about-section">
              <div className="section-icon">🚀</div>
              <h2>Get Started</h2>
              <div className="get-started-card">
                <p>
                  Ready to find your next home? Sign in to start browsing our extensive 
                  collection of rental properties. Whether you're looking for a studio 
                  apartment or a family house, RentHome has you covered.
                </p>
                <div className="get-started-features">
                  <div className="get-started-item">
                    <span className="get-started-icon">🔐</span>
                    <span>Secure Login</span>
                  </div>
                  <div className="get-started-item">
                    <span className="get-started-icon">📱</span>
                    <span>Easy Access</span>
                  </div>
                  <div className="get-started-item">
                    <span className="get-started-icon">⚡</span>
                    <span>Quick Search</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default About;

