import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import HomeIcon from '../assets/HomeIcon'

import { Home } from 'lucide-react';
import AnimatedBackground from "../AnimatedBackground/AnimatedBackground";

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Replace with your actual backend login endpoint
      const response = await fetch('https://your-api.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Invalid email or password');
      }

      // Pass the returned token or user data up to your app
      onLoginSuccess(data.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

 return (
    <>
    
    
    <AnimatedBackground />
  <div style={{ position: 'relative', minHeight: '100vh', padding: '1rem' }}>
    {/* Top-Left Home Button */}
    <button
      type="button"
      onClick={() => navigate('/')}
      style={{
        position: 'absolute',
        top: '1.5rem',
        left: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.5rem 0.75rem',
        cursor: 'pointer'
      }}
    >
      <Home size={20} />
      {/* <span>Go Back to Home</span> */}
    </button>

    {/* Centered Sign In Card */}
    <div style={{ maxWidth: '400px', margin: '4rem auto', padding: '1.5rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Sign In</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="email" style={{ display: 'block', marginBottom: '0.25rem' }}>Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="password" style={{ display: 'block', marginBottom: '0.25rem' }}>Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>

        <button type="submit" disabled={isLoading} style={{ width: '100%', padding: '0.75rem' }}>
          {isLoading ? 'Signing in...' : 'Log In'}
        </button>
      </form>
    </div>
  </div></>
);

}

export default Login;
