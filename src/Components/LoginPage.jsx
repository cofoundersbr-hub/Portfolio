import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import './LoginPage.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Welcome back, ${email || 'User'}!`);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h2>Sign in to BrainRoute</h2>
          <Link to="/" className="close-btn">&times;</Link>
        </div>

        <p>Use your account to access BrainRoute features</p>

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />

          <button type="submit" className="submit-btn">Sign In</button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
