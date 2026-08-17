import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/auth';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('zwat_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [accessToken, setAccessToken] = useState(() => localStorage.getItem('zwat_access_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyUser = async () => {
      const token = localStorage.getItem('zwat_access_token');
      if (token) {
        try {
          const profile = await authApi.getProfile();
          setUser(profile);
          localStorage.setItem('zwat_user', JSON.stringify(profile));
        } catch (err) {
          console.error('Session expired or invalid:', err);
          // Token refresh handled by axios interceptor, if that fails it clears localStorage
        }
      }
      setLoading(false);
    };

    verifyUser();

    // Listen for global logout events from axios interceptor
    const handleForcedLogout = () => {
      setUser(null);
      setAccessToken(null);
    };
    window.addEventListener('zwat_auth_logout', handleForcedLogout);
    return () => window.removeEventListener('zwat_auth_logout', handleForcedLogout);
  }, []);

  const login = async (username, password) => {
    const data = await authApi.login({ username, password });
    localStorage.setItem('zwat_access_token', data.access);
    localStorage.setItem('zwat_refresh_token', data.refresh);
    localStorage.setItem('zwat_user', JSON.stringify(data.user));
    setAccessToken(data.access);
    setUser(data.user);
    return data;
  };

  const register = async (userData) => {
    const data = await authApi.register(userData);
    localStorage.setItem('zwat_access_token', data.access);
    localStorage.setItem('zwat_refresh_token', data.refresh);
    localStorage.setItem('zwat_user', JSON.stringify(data.user));
    setAccessToken(data.access);
    setUser(data.user);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('zwat_access_token');
    localStorage.removeItem('zwat_refresh_token');
    localStorage.removeItem('zwat_user');
    setAccessToken(null);
    setUser(null);
  };

  const value = {
    user,
    accessToken,
    isAuthenticated: !!user && !!accessToken,
    loading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
