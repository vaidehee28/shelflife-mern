import { createContext, useContext, useEffect, useState } from 'react';
import api, { TOKEN_KEY } from '../api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)));

  useEffect(() => {
    const onExpired = () => setUser(null);
    window.addEventListener('auth:expired', onExpired);

    if (localStorage.getItem(TOKEN_KEY)) {
      api
        .get('/auth/me')
        .then(({ data }) => setUser(data.user))
        .catch(() => {}) // a 401 is handled in api.js; other errors keep the token
        .finally(() => setLoading(false));
    }
    return () => window.removeEventListener('auth:expired', onExpired);
  }, []);

  const authenticate = async (path, body) => {
    const { data } = await api.post(path, body);
    localStorage.setItem(TOKEN_KEY, data.token);
    setUser(data.user);
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
    }
  };

  const value = {
    user,
    setUser, // for updating householdId after create/join
    loading,
    login: (body) => authenticate('/auth/login', body),
    register: (body) => authenticate('/auth/register', body),
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
