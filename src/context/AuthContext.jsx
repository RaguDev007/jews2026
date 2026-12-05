import { createContext, useContext, useState } from 'react';
import axiosClient from '../api/axiosClient';

/**
 * ================================================================
 * CONTEXT — AuthContext
 * ----------------------------------------------------------------
 * Tracks the logged-in ADMIN across the whole app (not the shopper —
 * shopper "Login with Google" is handled by Spring's OAuth2 redirect
 * flow directly, since that needs a full page redirect to Google).
 * ================================================================
 */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const saved = localStorage.getItem('admin_user');
    return saved ? JSON.parse(saved) : null;
  });

  function login({ token, username, fullName }) {
    localStorage.setItem('admin_token', token);
    localStorage.setItem('admin_user', JSON.stringify({ username, fullName }));
    setAdmin({ username, fullName });
  }

  function logout() {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    setAdmin(null);
  }

  return (
    <AuthContext.Provider value={{ admin, login, logout, isLoggedIn: !!admin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
