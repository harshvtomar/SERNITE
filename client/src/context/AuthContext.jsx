import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const hydrateSession = useCallback(async () => {
    setLoading(true);
    const userToken = localStorage.getItem('sernite_user_token');
    const adminToken = localStorage.getItem('sernite_admin_token');

    await Promise.all([
      userToken
        ? api
            .getProfile()
            .then((res) => setUser(res.user))
            .catch(() => {
              localStorage.removeItem('sernite_user_token');
              setUser(null);
            })
        : Promise.resolve(),
      adminToken
        ? api
            .getAdminMe()
            .then((res) => setAdmin(res.admin))
            .catch(() => {
              localStorage.removeItem('sernite_admin_token');
              setAdmin(null);
            })
        : Promise.resolve(),
    ]);
    setLoading(false);
  }, []);

  useEffect(() => {
    hydrateSession();
  }, [hydrateSession]);

  const loginUser = async (credentials) => {
    const res = await api.login(credentials);
    localStorage.setItem('sernite_user_token', res.token);
    setUser(res.user);
    return res;
  };

  const loginWithGoogle = async (credential) => {
    const res = await api.googleLogin(credential);
    localStorage.setItem('sernite_user_token', res.token);
    setUser(res.user);
    return res;
  };

  const registerUser = async (payload) => {
    const res = await api.register(payload);
    localStorage.setItem('sernite_user_token', res.token);
    setUser(res.user);
    return res;
  };

  const logoutUser = () => {
    localStorage.removeItem('sernite_user_token');
    setUser(null);
  };

  const loginAdmin = async (credentials) => {
    const res = await api.adminLogin(credentials);
    localStorage.setItem('sernite_admin_token', res.token);
    setAdmin(res.admin);
    return res;
  };

  const logoutAdmin = () => {
    localStorage.removeItem('sernite_admin_token');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        admin,
        loading,
        setUser,
        loginUser,
        loginWithGoogle,
        registerUser,
        logoutUser,
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
