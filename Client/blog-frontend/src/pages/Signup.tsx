import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../pages/styles/Auth.css';

const Signup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const validate = () => {
    if (!email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) return 'Valid email is required.';
    if (password.length < 6) return 'Password must be at least 6 characters.';
    if (password !== confirmPassword) return 'Passwords do not match.';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (validation) {
      setError(validation);
      return;
    }
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await fetch('/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: email, password })
      });
      if (!res.ok) throw new Error((await res.json()).message || 'Signup failed');
      const data = await res.json();
      login(data.token, data.user); // log in immediately
      setSuccess('Signup successful!');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setTimeout(() => navigate('/'), 1000);
    } catch (err: any) {
      setError(err.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="auth-form">
        <h1>Sign Up</h1>
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        <label>Email</label>
        <input
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{ marginBottom: 20, fontSize: 16, padding: '14px 12px' }}
        />
        <label>Password</label>
        <input
          name="password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          minLength={6}
          style={{ marginBottom: 20, fontSize: 16, padding: '14px 12px' }}
        />
        <label>Confirm Password</label>
        <input
          name="confirmPassword"
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
          required
          minLength={6}
          style={{ marginBottom: 10, fontSize: 16, padding: '14px 12px' }}
        />
        <div style={{ marginBottom: 20, textAlign: 'right' }}>
          <button
            type="button"
            tabIndex={-1}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            style={{
              background: 'none',
              border: 'none',
              color: '#b71c1c',
              cursor: 'pointer',
              fontSize: 16,
              fontWeight: 600,
              padding: 0,
              marginTop: 0,
              marginBottom: 0
            }}
            onClick={() => setShowPassword(v => !v)}
          >
            {showPassword ? 'Hide Password' : 'Show Password'}
          </button>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Signing up...' : 'Sign Up'}
        </button>
      </form>
    </div>
  );
};

export default Signup;
