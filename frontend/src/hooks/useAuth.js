import { useEffect, useState } from 'react';
import { api, setAuthToken } from '../lib/api';

export function useAuth() {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = localStorage.getItem('token');
    setToken(t);
    setAuthToken(t);

    async function run() {
      try {
        if (!t) {
          setRole(null);
          return;
        }
        const res = await api.get('/api/me');
        setRole(res.data.role);
      } catch {
        localStorage.removeItem('token');
        setToken(null);
        setRole(null);
      } finally {
        setLoading(false);
      }
    }

    run();
  }, []);

  return { token, role, loading, setToken, setRole };
}

