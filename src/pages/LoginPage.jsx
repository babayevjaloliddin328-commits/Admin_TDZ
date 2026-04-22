import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const navigate = useNavigate();
  const { login, authLoading, authError } = useAuth();
  const [name, setName] = useState('Jaloliddin');
  const [password, setPassword] = useState('16082009');

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await login(name, password);
      navigate('/dashboard');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h1 className="login-title">Login</h1>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            placeholder="Ism"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Parol"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {authError ? <p className="error-text">{authError}</p> : null}
          <button type="submit" className="login-btn" disabled={authLoading}>
            {authLoading ? 'Yuklanmoqda...' : 'Kirish'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;