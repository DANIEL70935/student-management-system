import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, setAuthToken } from '../lib/api';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setError('');

    try {
      const payload = schema.parse({ email, password });
      const res = await api.post('/api/auth/login', payload);
      const { token, user } = res.data;

      localStorage.setItem('token', token);
      setAuthToken(token);

      navigate(`/${user.role}`);
    } catch (err) {
      setError(err?.response?.data?.error?.message || 'Login failed');
    }
  }

  return (
    <div className="container" style={{ padding: 28 }}>
      <div className="card" style={{ padding: 20 }}>
        <h1 style={{ margin: 0, fontSize: 22 }}>Sign in</h1>
        <p style={{ color: 'var(--muted)', marginTop: 6, marginBottom: 16 }}>
          Admin / Teacher / Student dashboards
        </p>

        <form onSubmit={onSubmit} className="col">
          <label className="col">
            Email
            <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="col">
            Password
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error ? (
            <div style={{ color: 'var(--danger)', fontWeight: 600, marginTop: 4 }}>{error}</div>
          ) : null}

          <button className="btn btnPrimary" type="submit" style={{ marginTop: 10 }}>
            Login
          </button>

          <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 10 }}>
            Sample: admin@example.com / Admin123! (seeded)
          </div>
        </form>
      </div>
    </div>
  );
}

