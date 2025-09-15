import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    try {
      const raw = localStorage.getItem('colab_session');
      if (raw) setUser(JSON.parse(raw));
    } catch {}
  }, []);
  const login = async (email, password) => {
    if (email === 'demo@colab.ai' && password === 'Demo@123') {
      const u = { email, role: 'researcher' };
      localStorage.setItem('colab_session', JSON.stringify(u));
      setUser(u);
      return { ok: true };
    }
    return { ok: false, error: 'Invalid credentials' };
  };
  const logout = () => {
    localStorage.removeItem('colab_session');
    setUser(null);
  };
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
