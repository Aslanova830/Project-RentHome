import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const VALID_USERNAME = 'user';
const VALID_PASSWORD = 'user123';

function SignIn({ onLogin, isLoggedIn, onLogout }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      localStorage.setItem('isLoggedIn', 'true');
      setError('');
      onLogin();
      navigate('/');
    } else {
      setError('Invalid username or password');
      setTimeout(() => {
        setError('');
      }, 3000);
    }
  };

  return (
    <div className="signin-page-wrapper">
      <Navbar isLoggedIn={isLoggedIn} onLogout={onLogout} />
      
      <div className="login-container">
        <div className="login-box">
          <h1>RentHome</h1>
          <p className="subtitle">Welcome back! Please sign in.</p>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>
            <div className="error-message">{error}</div>
            <button type="submit" className="login-btn">Sign In</button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default SignIn;

