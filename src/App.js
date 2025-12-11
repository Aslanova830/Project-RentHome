import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import SignIn from './pages/SignIn';
import PropertyDetail from './pages/PropertyDetail';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route 
            path="/" 
            element={
              isLoggedIn ? (
                <Home isLoggedIn={isLoggedIn} onLogout={handleLogout} />
              ) : (
                <Navigate to="/signin" replace />
              )
            } 
          />
          <Route 
            path="/signin" 
            element={
              isLoggedIn ? (
                <Navigate to="/" replace />
              ) : (
                <SignIn onLogin={handleLogin} isLoggedIn={isLoggedIn} onLogout={handleLogout} />
              )
            } 
          />
          <Route 
            path="/about" 
            element={
              isLoggedIn ? (
                <About isLoggedIn={isLoggedIn} onLogout={handleLogout} />
              ) : (
                <Navigate to="/signin" replace />
              )
            } 
          />
          <Route 
            path="/property/:id" 
            element={
              isLoggedIn ? (
                <PropertyDetail isLoggedIn={isLoggedIn} onLogout={handleLogout} />
              ) : (
                <Navigate to="/signin" replace />
              )
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
