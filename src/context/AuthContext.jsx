import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');

    if (savedUser) {
      return JSON.parse(savedUser);
    }

    return null;
  });
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const login = useCallback(async (name, password) => {
    setAuthLoading(true);
    setAuthError('');

    try {
      if (name === 'Jaloliddin' && password === '16082009') {
        const nextToken = 'simple-demo-token';
        const nextUser = { name: 'Jaloliddin' };

        localStorage.setItem('token', nextToken);
        localStorage.setItem('user', JSON.stringify(nextUser));

        setToken(nextToken);
        setUser(nextUser);
      } else {
        throw new Error("Login yoki parol noto'g'ri");
      }
    } catch (error) {
      const message = error.message || 'Login xatolik bilan tugadi';
      setAuthError(message);
      throw error;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken('');
    setUser(null);
    setAuthError('');
  }, []);

  const value = useMemo(() => {
    return {
      user,
      token,
      authLoading,
      authError,
      login,
      logout,
    };
  }, [user, token, authLoading, authError, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
